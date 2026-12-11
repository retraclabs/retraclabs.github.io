import { createServer, defineConfig, type Plugin } from 'vite'
import fs from 'fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// public/.well-known/security.txt has to carry an expiry date under a year out,
// and an expired one is invalid. Warn when it gets close, both when the dev
// server starts and in the deploy build (where it also shows as an annotation
// on the GitHub Actions run). MAINTAINING.md, "Security Contact".
const securityTxtExpiry = (): Plugin => ({
  name: 'security-txt-expiry',
  buildStart() {
    const file = path.resolve(__dirname, 'public/.well-known/security.txt')
    let message = ''
    try {
      const expires = fs.readFileSync(file, 'utf8').match(/^Expires:\s*(\S+)/m)?.[1] ?? ''
      const days = Math.floor((new Date(expires).getTime() - Date.now()) / 86_400_000)
      if (Number.isNaN(days)) message = 'security.txt has no valid Expires line.'
      else if (days < 0) message = `security.txt expired ${-days} days ago. Move its Expires line ahead.`
      else if (days < 45) message = `security.txt expires in ${days} days. Move its Expires line ahead.`
    } catch {
      message = 'public/.well-known/security.txt is missing.'
    }
    if (!message) return
    this.warn(message)
    if (process.env.GITHUB_ACTIONS) console.log(`::warning file=public/.well-known/security.txt::${message}`)
  },
})

// Shared with the server lightPages() starts during the build.
const alias = {
  // Alias @ to the src directory
  '@': path.resolve(__dirname, './src'),
}
// File types to support raw imports. Never add .css, .tsx, or .ts files to this.
const assetsInclude = ['**/*.svg', '**/*.csv']

/* The light version of the homepage, /light/ and /light/es/: plain pages that
   src/light/page.ts renders from the site's own data, for connections too slow
   for the app. The build writes them into dist with their icons; `npm run dev`
   renders them on request. MAINTAINING.md, "The Light Version". */
const lightPages = (): Plugin => {
  type PageModule = typeof import('./src/light/page')
  const page = '/src/light/page.ts'
  const font = '/fonts/silkscreen-regular.woff2'

  /** The 96px icon tools/app-icons.py writes beside each 256px one, or the
   *  256px one if it isn't there. `appIcon` is the file's address in dev. */
  const smallIcon = (appIcon: string) => {
    const small = appIcon.replace(/\.webp$/, '-96.webp')
    return fs.existsSync(path.join(__dirname, small)) ? small : appIcon
  }

  /** The same token the full site sends with, so both count in one place. */
  const analyticsToken = () =>
    fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8').match(/"token":\s*"([0-9a-f]+)"/)?.[1]

  return {
    name: 'light-pages',

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '').split(/[?#]/)[0]
        if (!/^\/light(\/|$)/.test(url)) return next()
        try {
          const { LIGHT_PATHS, renderLightPage } = (await server.ssrLoadModule(page)) as PageModule
          const language = (Object.keys(LIGHT_PATHS) as (keyof typeof LIGHT_PATHS)[]).find(
            (code) => LIGHT_PATHS[code] === url || LIGHT_PATHS[code] === `${url}/`,
          )
          if (!language) return next()
          // GitHub Pages adds the slash with a redirect; so does this.
          if (!url.endsWith('/')) {
            res.writeHead(301, { Location: `${url}/` })
            return res.end()
          }
          const html = renderLightPage(language, {
            icon: (project) => project.appIcon && smallIcon(project.appIcon),
            font,
          })
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },

    async generateBundle() {
      // The page imports the site's data, images and all, so it is loaded the
      // way the dev server would load it.
      const server = await createServer({
        configFile: false,
        root: __dirname,
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true, include: [] },
        resolve: { alias },
        assetsInclude,
      })
      try {
        const { LIGHT_PATHS, renderLightPage } = (await server.ssrLoadModule(page)) as PageModule
        const icons = new Map<string, string>()
        const icon = (project: { appIcon?: string }) => {
          if (!project.appIcon) return undefined
          const file = smallIcon(project.appIcon)
          if (!icons.has(file)) {
            const reference = this.emitFile({
              type: 'asset',
              name: `${path.basename(path.dirname(file))}-${path.basename(file)}`,
              source: fs.readFileSync(path.join(__dirname, file)),
            })
            icons.set(file, `/${this.getFileName(reference)}`)
          }
          return icons.get(file)
        }
        const token = analyticsToken()
        if (!token) this.warn('No Cloudflare Web Analytics token in index.html, so the light pages have no analytics.')
        for (const language of Object.keys(LIGHT_PATHS) as (keyof typeof LIGHT_PATHS)[]) {
          this.emitFile({
            type: 'asset',
            fileName: `${LIGHT_PATHS[language].slice(1)}index.html`,
            source: renderLightPage(language, { icon, font, analyticsToken: token }),
          })
        }
      } finally {
        await server.close()
      }
    },
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    securityTxtExpiry(),
    lightPages(),
  ],
  resolve: { alias },
  assetsInclude,
})
