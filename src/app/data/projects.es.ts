/* Spanish copy for the projects in projects.ts, keyed by slug.

   Anything left out shows in English, so a translation can be partial and the
   page still works. Two rules keep the Spanish from going stale:

   - Text that changes with a release (the version lists, and anything else
     that changes with them) goes under `releases`, keyed by the version it was
     written for. It is used only while that version is the project's
     `version.current`, so bumping the English to a new version shows English
     there until the Spanish catches up, never last release's list.
   - When you change English text elsewhere, change it here too, or delete the
     Spanish field so the English shows.

   Never give an unannounced project a `summary` here: a summary is what
   announces a project, in any language.

   Spanish style: sentence case, no comma before "y", and the Mexican usage the
   apps themselves use. See MAINTAINING.md → "Languages". */

import type { Feature } from './projects';

export type ProjectText = {
  teaser?: string;
  summary?: string;
  description?: string;
  highlights?: string[];
  nextSteps?: string[];
  price?: string;
  requires?: string;
  /** Only the words: version numbers come from projects.ts. A line with a
   *  link gives its link's label in Spanish too, and the same English href. */
  version?: { currentFeatures: Feature[]; nextFeatures: Feature[]; alsoOn?: { nextFeatures: Feature[] } };
};

export type ProjectTranslation = ProjectText & {
  releases?: Record<string, ProjectText>;
};

export const PROJECTS_ES: Record<string, ProjectTranslation> = {
  // Neutral Spanish for Mexico and Spain, like the app: no ustedes or vosotros,
  // and the app's own words (Noche de Alfombra, «¿Tienes un minuto?», alfombra).
  'get-on-the-rug': {
    teaser: 'Una forma guiada de que dos personas tengan una conversación difícil, un turno a la vez.',
    summary: 'Una forma guiada de tener esa conversación difícil. Dos personas, una alfombra, un turno a la vez.',
    description:
      'Get On The Rug le da forma a una conversación difícil entre dos personas. Se elige un tema o uno propio, se ' +
      'leen juntos en voz alta cinco reglas breves y empieza la conversación. Uno habla durante uno, dos, tres o cinco ' +
      'minutos mientras el otro escucha. Luego quien escucha tiene un minuto para repetir lo que oyó, y quien habla ' +
      'le dice qué captó bien y qué falta. Cada ronda va un nivel más a fondo, de «lo que pasó» a «lo que hay debajo» ' +
      'y a «lo que necesito», y la conversación cierra con lo que cada uno agradece del otro y un próximo paso para cada ' +
      'uno. Cualquiera de los dos puede pausar durante un turno. Cuando solo uno tiene algo que decir, está ' +
      '«¿Tienes un minuto?»: esa persona habla en cada turno, cada vez un nivel más a fondo, y la otra repite lo que ' +
      'oyó, pregunta «¿Hay algo más?» y responde al final.\n\n' +
      'Para un grupo, Noche de Alfombra lo convierte en un juego de fiesta para tres o más personas con un solo ' +
      'teléfono: una ruleta elige quién habla y quién escucha, quien habla tiene 30, 60 o 90 segundos, y el grupo ' +
      'vota si quien escucha captó la idea.\n\n' +
      'Funciona con un teléfono sobre la alfombra, entre los dos, con la mitad de arriba de la pantalla girada hacia ' +
      'quien se sienta enfrente, o con dos teléfonos unidos por un código de cuatro caracteres. Dos teléfonos se ' +
      'comunican directamente por Wi-Fi, sin ningún servidor de por medio, y la conexión entre ellos está cifrada. ' +
      'La app no abre conexiones a internet por sí sola, no pide cuenta y no tiene analíticas; Apple se encarga de ' +
      'las compras. Los tres primeros usos en cada teléfono son gratis, sean conversaciones o Noches de Alfombra, y ' +
      'Premium desbloquea el resto, con un plan anual o una compra única de por vida. En inglés y en español. ' +
      'Su propio sitio es getontherug.co.\n\n' +
      'Get On The Rug no es terapia, orientación psicológica ni atención en crisis. Si en algún momento no te ' +
      'sientes a salvo, detente y busca ayuda. Get On The Rug™ es una marca comercial de Thomas Brad Murphy.',
    highlights: [
      'Uno habla, el otro escucha: turnos de uno, dos, tres o cinco minutos, y luego un minuto para que quien escucha repita lo que oyó. O «¿Tienes un minuto?», cuando solo uno tiene algo que decir.',
      'Un teléfono, dos o todo un grupo: un teléfono sobre la alfombra entre los dos, dos teléfonos unidos por un código de cuatro caracteres (se conectan directamente por Wi-Fi, con la conexión cifrada y sin ningún servidor de por medio) o un teléfono que pasa de mano en mano en la Noche de Alfombra.',
      'Sin servidores, sin cuenta: la app no abre conexiones a internet por sí sola, no tiene analíticas y nunca graba lo que se dice en voz alta. Apple se encarga de las compras.',
    ],
    price: 'Gratis para probar, con Premium como plan anual o compra única de por vida',
    requires: 'iOS 17 o posterior',
  },

  'hash-drop': {
    teaser:
      'Comprueba que una descarga sea exactamente lo que publicó su autor, verificando hashes, firmas y notarización en tu Mac.',
    summary:
      'Ten la certeza de que el archivo que tienes es el que querías descargar. Sin subidas, sin cuenta, sin red.',
    description:
      'Hash Drop comprueba que una descarga sea exactamente lo que publicó su autor. Suelta un archivo, pega el hash ' +
      'del sitio del autor y obtén una respuesta clara: coincide o no coincide. Lee listas de sumas de verificación ' +
      'como SHA256SUMS y detecta un “PDF” que en realidad es un programa. Hash Drop Pro verifica firmas PGP, minisign ' +
      'y SSH, muestra quién firmó una app y si Apple la notarizó, y revisa las descargas nuevas en cuanto llegan.\n\n' +
      'No tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
      'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. Verificar archivos es gratis, y ' +
      'Pro es una compra única, sin suscripción. Buscamos testers para la beta.',
    highlights: [
      'Una respuesta clara: pega el hash del autor y obtén coincide o no coincide, con MD5, SHA-1, SHA-256, SHA-512 y SHA-3.',
      'Prueba de quién la hizo: listas de sumas de verificación firmadas (PGP, minisign y SSH), firmas de código y notarización, todo verificado en tu Mac.',
      'Sin acceso a la red, y puedes comprobarlo: la app no tiene el permiso de red, así que no puede subir tus archivos. Verifícalo en Terminal.',
    ],
    nextSteps: [
      'Reunir los comentarios de quienes prueban la beta, sobre todo de cualquier resultado que no quede claro',
      'Ajustar las notificaciones de Downloads Guard y Folder Monitor según cómo las usan los testers',
      'Lanzarla en el Mac App Store, gratis y con una mejora a Pro de pago único',
    ],
  },

  'project-deacon': {
    teaser: 'Prepara tu Mac para cada parte de tu día: abre las apps, archivos y enlaces que necesitas y oculta el resto.',
  },

  'project-cobra': {
    teaser: 'Notas de sesión privadas para profesionales clínicos, redactadas en tu Mac.',
  },

  apunte: {
    teaser: 'Convierte audio, video y conversaciones en vivo en texto, por completo en tu dispositivo.',
    summary:
      'Transcripción en tu dispositivo. Tus grabaciones, tus llamadas, tus palabras. Sin cuenta, sin red y con una sincronización que solo tus dispositivos pueden abrir.',
    description:
      'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
      'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
      'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ambos ' +
      'lados en una sola transcripción.\n\n' +
      'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
      'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción es gratuita; ' +
      'Premium agrega nombres de hablantes, resúmenes, búsqueda en toda la biblioteca, transcripción en vivo y ' +
      'exportación con formato, como suscripción o como compra única de por vida.',
    highlights: [
      'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que por sí misma no puede enviar tu audio a ningún lado. Verifícalo en Terminal. Con la sincronización activada, a iCloud solo llegan archivos bajo llave, y solo tus dispositivos pueden abrirlos.',
      'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
      'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
      'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción y la exportación a texto sin formato, texto con marcas de tiempo y JSON son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
    ],
    price: 'Gratis, con Premium como suscripción o compra única',
    requires: 'macOS, iOS o iPadOS 26 o posterior',
    releases: {
      '1.1.1': {
        version: {
          currentFeatures: [
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción',
            'Nombres de hablantes, resúmenes generados en el dispositivo en el idioma de la transcripción y búsqueda en todas las transcripciones',
            'Modo de revisión, que marca las líneas de las que el reconocedor no estaba seguro',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word',
            'Selecciona varias transcripciones a la vez para eliminarlas, o para borrar su audio, todas juntas',
            'Canjea un código de oferta desde la app',
          ],
          nextFeatures: [
            'La app en español, y después otros idiomas',
            'Etiquetas de hablante para llamadas, que distinguen automáticamente tu lado del suyo',
          ],
        },
      },
      '1.2': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción es gratuita; ' +
          'Premium agrega nombres de hablantes, resúmenes, búsqueda en toda la biblioteca, transcripción en vivo y ' +
          'exportación con formato, como suscripción o como compra única de por vida. La app está en español y en inglés.',
        version: {
          currentFeatures: [
            'Toda la app en español, siguiendo el idioma de tu Mac',
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción',
            'Nombres de hablantes, resúmenes generados en el dispositivo en el idioma de la transcripción y búsqueda en todas las transcripciones',
            'Modo de revisión, que marca las líneas de las que el reconocedor no estaba seguro y las cuenta',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word',
            'Selecciona varias transcripciones a la vez para eliminarlas, o para borrar su audio, todas juntas',
            'Canjea un código de oferta desde la app',
          ],
          nextFeatures: [
            'Exporta una grabación gratis, o un clip de cualquier línea',
            'Hablantes con su propio color, y llamadas que se etiquetan solas: Yo y Otros',
            'Bloqueo con Touch ID o la contraseña de tu Mac',
            'Cinco estilos, entre ellos Taquigrafía, propio de Apunte',
          ],
        },
      },
      // Apunte 1.3, approved 2026-10-09. Coming next is 1.4's settled Mac features; Identify
      // Speakers joins the list after the lawyer's review of its privacy wording.
      '1.3': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción y la ' +
          'exportación de la grabación misma son gratuitas; Premium agrega nombres de hablantes, resúmenes, búsqueda ' +
          'en toda la biblioteca, transcripción en vivo, exportación con formato y clips de audio, como suscripción o ' +
          'como compra única de por vida. La app está en español y en inglés, y se bloquea con Touch ID o Face ID.',
        highlights: [
          'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que no puede subir tu audio. Verifícalo en Terminal.',
          'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
          'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
          'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción, el bloqueo, todos los estilos y la exportación a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
        ],
        version: {
          currentFeatures: [
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción y cada línea etiquetada como Yo u Otros',
            'Exporta la grabación misma gratis, o un clip de cualquier línea',
            'Nombres de hablantes con su propio color, resúmenes generados en el dispositivo en el idioma de la transcripción y búsqueda en todas las transcripciones',
            'Modo de revisión, que marca las líneas de las que el reconocedor no estaba seguro y las cuenta',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word',
            'Bloqueo con Touch ID o la contraseña de tu Mac, y cinco estilos, entre ellos Taquigrafía, propio de Apunte',
            'Toda la app en español y en inglés, siguiendo el idioma de tu Mac',
          ],
          nextFeatures: [
            'Controles en la barra de menús para llamadas y reuniones, sin abrir la ventana',
            'La tipografía de cada estilo en toda la ventana',
          ],
        },
      },
      // Apunte 1.4, released 2026-10-21. Coming next is 1.5's decided Mac features.
      '1.4': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción y la ' +
          'exportación de la grabación misma son gratuitas; Premium agrega nombres de hablantes, resúmenes, búsqueda ' +
          'en toda la biblioteca, transcripción en vivo, exportación con formato y clips de audio, como suscripción o ' +
          'como compra única de por vida. La app está en español y en inglés, y se bloquea con Touch ID o Face ID.',
        highlights: [
          'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que no puede subir tu audio. Verifícalo en Terminal.',
          'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
          'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
          'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción, el bloqueo, todos los estilos y la exportación a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
        ],
        version: {
          currentFeatures: [
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción y cada línea etiquetada como Yo u Otros',
            'Identificar hablantes: Apunte distingue las voces de una grabación en tu Mac y las numera, y tú nombras a cada persona una vez',
            'Envía transcripciones a otra Mac con AirDrop o un cable: un solo archivo cifrado que solo tus dispositivos pueden abrir, sin nube y sin cuenta',
            'Controles en la barra de menús para llamadas y reuniones, sin abrir la ventana',
            'Exporta la grabación misma gratis, o un clip de cualquier línea',
            'Nombres de hablantes con su propio color, resúmenes generados en el dispositivo que leen tus ediciones y los nombres de los hablantes, y búsqueda en todas las transcripciones',
            'Modo de revisión, que marca las líneas de las que el reconocedor no estaba seguro y las cuenta',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word',
            'Bloqueo con Touch ID o la contraseña de tu Mac, y cinco estilos, cada uno con su tipografía en toda la ventana, en español y en inglés',
          ],
          nextFeatures: [
            'Tus propias notas junto a la transcripción, cada una en el momento en que la escribiste, que un resumen sigue como guía',
            'Buscar y reemplazar, y correcciones guardadas para las palabras que Apunte suele escribir mal',
            'Un modo de revisión que también marca números y dosis',
            'Tiempo de habla, y las líneas de un solo hablante',
            'Una oferta para transcribir cuando empieza una llamada',
          ],
        },
      },
      // Apunte 1.5 (shipped as 1.5.1), released 2026-10-28.
      '1.5': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción y la ' +
          'exportación de la grabación misma son gratuitas; Premium agrega nombres de hablantes, resúmenes, búsqueda ' +
          'en toda la biblioteca, transcripción en vivo, exportación con formato y clips de audio, como suscripción o ' +
          'como compra única de por vida. La app está en español y en inglés, y se bloquea con Touch ID o Face ID.',
        highlights: [
          'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que no puede subir tu audio. Verifícalo en Terminal.',
          'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
          'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
          'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción, el bloqueo, todos los estilos y la exportación a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
        ],
        version: {
          currentFeatures: [
            'Tus propias notas en un panel junto a la transcripción: escribe mientras escuchas y cada nota queda en el momento en que empezaste a escribir, en vivo o al reproducir',
            'Una oferta para transcribir cuando empieza una llamada en FaceTime, Zoom o tu navegador: un clic, y modo de llamada si usas audífonos',
            'Buscar y reemplazar, y correcciones guardadas para las palabras que Apunte suele escribir mal',
            'Un modo de revisión que también marca cada número, y las notas cuyo número no coincide con lo que se dijo',
            'Tiempo de habla, y las líneas de un solo hablante',
            'Una sesión en vivo que sobrevive a un cierre inesperado: la grabación y tus notas vuelven la próxima vez que abres Apunte',
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción y cada línea etiquetada como Yo u Otros',
            'Identificar hablantes: Apunte distingue las voces de una grabación en tu Mac y las numera, y tú nombras a cada persona una vez',
            'Envía transcripciones a tu iPhone, iPad u otra Mac con AirDrop o un cable: un solo archivo cifrado que solo tus dispositivos pueden abrir, sin nube y sin cuenta',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word, o la grabación misma, gratis',
          ],
          nextFeatures: [
            'Sincronización automática entre tus dispositivos, a través de tu propio iCloud Drive, en archivos sellados que solo tus dispositivos pueden abrir',
          ],
        },
      },
      // Apunte 1.6, released 2026-11-09: the overall summary and clearer secondary text. Coming next is folder sync (1.7).
      '1.6': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción y la ' +
          'exportación de la grabación misma son gratuitas; Premium agrega nombres de hablantes, resúmenes, búsqueda ' +
          'en toda la biblioteca, transcripción en vivo, exportación con formato y clips de audio, como suscripción o ' +
          'como compra única de por vida. La app está en español y en inglés, y se bloquea con Touch ID o Face ID.',
        highlights: [
          'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que no puede subir tu audio. Verifícalo en Terminal.',
          'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
          'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
          'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción, el bloqueo, todos los estilos y la exportación a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
        ],
        version: {
          currentFeatures: [
            'Un resumen de toda la grabación al final del resumen de una grabación larga: una breve visión general, los puntos principales de principio a fin y las tareas pendientes en una sola lista, cada uno enlazado al momento del que proviene',
            'Fechas, horas y textos secundarios más fáciles de leer en todos los estilos, y con toda su intensidad con Aumentar contraste',
            'Tus propias notas en un panel junto a la transcripción: escribe mientras escuchas y cada nota queda en el momento en que empezaste a escribir, en vivo o al reproducir',
            'Una oferta para transcribir cuando empieza una llamada en FaceTime, Zoom o tu navegador: un clic, y modo de llamada si usas audífonos',
            'Buscar y reemplazar, y correcciones guardadas para las palabras que Apunte suele escribir mal',
            'Una sesión en vivo que sobrevive a un cierre inesperado: la grabación y tus notas vuelven la próxima vez que abres Apunte',
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción y cada línea etiquetada como Yo u Otros',
            'Identificar hablantes: Apunte distingue las voces de una grabación en tu Mac, iPhone o iPad y las numera, y tú nombras a cada persona una vez',
            'Envía transcripciones a tu iPhone, iPad u otra Mac con AirDrop o un cable: un solo archivo cifrado que solo tus dispositivos pueden abrir, sin nube y sin cuenta',
            'Exportación a texto sin formato, texto con marcas de tiempo, JSON, SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word, o la grabación misma, gratis',
          ],
          nextFeatures: [
            'Sincronización automática entre tus dispositivos, a través de tu propio iCloud Drive, en archivos sellados que solo tus dispositivos pueden abrir',
          ],
          alsoOn: {
            nextFeatures: [
              'Un resumen de toda la grabación en iPhone y iPad: el resumen de una grabación larga termina con uno de toda ella, con cada punto enlazado al momento del que proviene',
            ],
          },
        },
      },
      // Apunte 1.7 on the Mac and 1.3.1 on iPhone and iPad: sync (on the site 2026-12-21). Nothing coming
      // to the Mac is announced (no `next` in projects.ts); coming next is iOS 1.4's language choice.
      '1.7': {
        description:
          'Apunte convierte audio y video en transcripciones precisas y con marcas de tiempo, por completo en tu Mac, iPhone o iPad. ' +
          'Suelta una nota de voz, una entrevista, una clase o un video: si tu dispositivo puede reproducirlo, Apunte puede ' +
          'transcribirlo. O transcribe en vivo: la sala en la que estás, o una llamada o reunión con audífonos, con ' +
          'ambos lados en una sola transcripción.\n\n' +
          'En la Mac, no tiene el permiso de red saliente, así que el propio código de la app no puede abrir una conexión de red. ' +
          'No tienes que creerlo a ciegas: compruébalo en la app firmada con codesign. La transcripción y la ' +
          'exportación de la grabación misma son gratuitas; Premium agrega nombres de hablantes, resúmenes, búsqueda ' +
          'en toda la biblioteca, transcripción en vivo, exportación con formato y clips de audio, como suscripción o ' +
          'como compra única de por vida. La app está en español y en inglés, y se bloquea con Touch ID o Face ID.',
        highlights: [
          'Sin acceso a la red, y en la Mac puedes comprobarlo: la app no tiene el permiso de red, así que por sí misma no puede enviar tu audio a ningún lado. Verifícalo en Terminal. Con la sincronización activada, a iCloud solo llegan archivos bajo llave, y solo tus dispositivos pueden abrirlos.',
          'Precisa con grabaciones reales: en una conversación de 64 minutos entre dos personas capturó el mismo contenido que MacWhisper, y conservó las vacilaciones y los arranques en falso en lugar de suavizarlos.',
          'En vivo, para la sala o la llamada: las palabras aparecen mientras la gente habla, y en la Mac una llamada con audífonos pone ambos lados en una sola transcripción. La grabación se queda en tu dispositivo para que puedas cotejar cualquier línea con ella.',
          'Una versión gratuita de verdad completa: la transcripción, la edición, la reproducción, el bloqueo, todos los estilos y la exportación a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma son gratis. El JSON lo lleva todo, así que tu trabajo nunca queda atrapado.',
        ],
        version: {
          currentFeatures: [
            {
              text: 'Sincroniza con tu iPhone, iPad y otras Mac a través de tu propio iCloud Drive, bajo llave en tu dispositivo con una llave que solo tienen tus dispositivos; las grabaciones, si quieres',
              link: { label: 'Cómo funciona', href: '#/sync' },
            },
            'Un resumen de toda la grabación al final del resumen de una grabación larga: una breve visión general, los puntos principales de principio a fin y las tareas pendientes en una sola lista, cada uno enlazado al momento del que proviene',
            'Fechas, horas y textos secundarios más fáciles de leer en todos los estilos, y con toda su intensidad con Aumentar contraste',
            'Tus propias notas en un panel junto a la transcripción: escribe mientras escuchas y cada nota queda en el momento en que empezaste a escribir, en vivo o al reproducir',
            'Una oferta para transcribir cuando empieza una llamada en FaceTime, Zoom o tu navegador: un clic, y modo de llamada si usas audífonos',
            'Buscar y reemplazar, y correcciones guardadas para las palabras que Apunte suele escribir mal',
            'Una sesión en vivo que sobrevive a un cierre inesperado: la grabación y tus notas vuelven la próxima vez que abres Apunte',
            'Transcripción en vivo desde el micrófono, o desde una llamada o reunión con audífonos, con ambos lados en una sola transcripción y cada línea etiquetada como Yo u Otros',
            'Identificar hablantes: Apunte distingue las voces de una grabación en tu Mac, iPhone o iPad y las numera, y tú nombras a cada persona una vez',
            'Envía transcripciones a tu iPhone, iPad u otra Mac con AirDrop o un cable: un solo archivo cifrado que solo tus dispositivos pueden abrir, sin cuenta',
          ],
          nextFeatures: [],
          alsoOn: {
            nextFeatures: [
              'Elegir el idioma al grabar o importar en iPhone y iPad, para que una conversación en español o en inglés se transcriba en su propio idioma, sea cual sea el idioma de tu teléfono',
            ],
          },
        },
      },
    },
  },

  retazo: {
    teaser: 'Historial del portapapeles que vive en tu barra de menús.',
    summary:
      'Tu portapapeles, con memoria. Capturas de pantalla en las que puedes buscar, un atajo global, tres estilos y privacidad integrada. Todo se queda en tu Mac.',
    description:
      'Retazo guarda todo lo que copias y lo deja a un clic o a un atajo de distancia. Presiona ⌃⌘V en cualquier app, ' +
      'elige un recorte y ⌘V lo pega justo donde estabas. Las capturas de pantalla se guardan con el texto que ' +
      'contienen, leído en tu Mac, para que una búsqueda las encuentre. Los fragmentos guardan el texto que escribes ' +
      'una y otra vez, y también funcionan en la app Atajos.\n\n' +
      'Lo que copias desde un gestor de contraseñas no se guarda, los códigos de un solo uso desaparecen a los cinco ' +
      'minutos y los enlaces pierden sus parámetros de rastreo. No tiene el permiso de red saliente, así que el propio ' +
      'código de la app no puede abrir una conexión de red. No tienes que creerlo a ciegas: compruébalo en la app ' +
      'firmada con codesign. Una sola compra, sin suscripción.\n\n' +
      'Retazo (un pedazo de tela, un recorte) se llamaba Snippystack hasta la versión 2.0. Es la misma app con otro ' +
      'nombre, y todo lo que guardaste vino con ella.',
    highlights: [
      'Un atajo, cualquier app: presiona ⌃⌘V, elige un recorte y pégalo donde estabas. No necesita permisos de Accesibilidad ni de Monitoreo de entrada.',
      'Capturas en las que puedes buscar: el texto de las imágenes copiadas se lee en tu Mac con el framework Vision de Apple, y nunca se sube.',
      'Sin acceso a la red, y puedes comprobarlo: la app no tiene el permiso de red, así que no puede enviar tu portapapeles a ningún lado. Verifícalo en Terminal.',
    ],
    price: 'US$2.99 (el precio varía según el país)',
    requires: 'macOS 14 o posterior',
    releases: {
      '2.2': {
        version: {
          currentFeatures: [
            'Retazo en español, con las acciones de Atajos incluidas: sigue el idioma de tu Mac, o puedes elegir español solo para Retazo',
            'El cordel baja cuando presionas ⌃⌘L o arrastras algo a la barra de menús, y desde el borde superior de la pantalla solo si activas esa opción',
            'Mission Control oculta el cordel, los clics pasan por sus partes vacías hasta las ventanas de abajo, y vuelve a subir poco después de que el puntero deja sus tarjetas',
            'El cordel: las capturas de pantalla y los clips se cuelgan de un cordel en la parte superior de la pantalla, por encima de todas las ventanas, listos para arrastrarlos a cualquier app',
            'Arrastra cualquier cosa a la barra de menús para colgarla, o haz clic derecho en un clip o fragmento y elige Colgar en el cordel',
            'Arrastra clips directamente desde el panel y la ventana de historial a chats, documentos y campos para subir archivos',
            'Una carpeta de capturas de pantalla que Retazo vigila, para que cada captura que guardes se cuelgue sola',
            'Historial del portapapeles en tu barra de menús: texto, enlaces, código e imágenes, cada uno a un clic de volver a tu portapapeles',
            'Un atajo global, ⌃⌘V, que abre tus clips desde cualquier app sin permisos especiales',
            'Imágenes con texto en el que puedes buscar, leído en tu Mac con el framework Vision de Apple',
            'Fragmentos para el texto que escribes una y otra vez, con edición, exportación e importación, y acciones de Atajos',
            'Copiar como (mayúsculas y minúsculas, Base64, JSON con formato y más) y Copiar juntos para varios clips a la vez',
            'Tres estilos (Glass, Tech y Notepad), cada uno con su diseño claro y oscuro, además de Liquid Glass en macOS 26',
            'Las copias de gestores de contraseñas no se guardan, Pausar captura, Olvido automático, códigos de un solo uso que desaparecen y enlaces sin parámetros de rastreo',
          ],
          nextFeatures: [
            'Sincronización opcional de tus fragmentos entre tus Mac, por una carpeta que eliges en iCloud Drive: desactivada hasta que la actives, bajo llave en tu Mac con una llave que solo tienen tus Mac, y nunca con tu historial del portapapeles',
          ],
        },
      },
      '2.0': {
        version: {
          currentFeatures: [
            'Historial del portapapeles en tu barra de menús: texto, enlaces, código e imágenes, cada uno a un clic de volver a tu portapapeles',
            'Un atajo global, ⌃⌘V, que abre tus recortes desde cualquier app sin permisos especiales',
            'Imágenes con texto en el que puedes buscar, leído en tu Mac con el framework Vision de Apple',
            'Fragmentos para el texto que escribes una y otra vez, con edición, exportación e importación, y acciones de Atajos',
            'Copy As (mayúsculas y minúsculas, Base64, JSON con formato y más) y Copy Together para varios recortes a la vez',
            'Una ventana de historial que filtra por tipo o por la app de la que vino cada recorte',
            'Tres estilos (Glass, Tech y Notepad), cada uno con su diseño claro y oscuro, además de Liquid Glass en macOS 26',
            'Las copias de gestores de contraseñas no se guardan, Pause Capture, Auto-Forget, códigos de un solo uso que desaparecen y enlaces sin parámetros de rastreo',
          ],
          nextFeatures: [
            'Sincronización opcional de tus fragmentos con iCloud, desactivada a menos que la actives. Tu historial del portapapeles nunca se sincroniza.',
          ],
        },
      },
    },
  },

  amparo: {
    teaser: 'Seguimiento del ciclo privado que nunca sale de tu iPhone.',
    summary: 'Seguimiento del ciclo para iPhone, con la privacidad primero. Tu cuerpo, tus datos: sin nube, sin ruido.',
    description:
      'Amparo es una app de seguimiento del ciclo para iPhone pensada en torno a la privacidad, la claridad y la ' +
      'tranquilidad. En lugar de convertir tu cuerpo en un tablero de alertas y rachas, Amparo te ayuda a registrar ' +
      'síntomas, seguir tu estado de ánimo y notar patrones, con una interfaz más tranquila y humana que nunca juzga ' +
      'ni alarma.\n\n' +
      'Todo se queda en tu dispositivo. No necesitas una cuenta. No se sincroniza con la nube.\n\n' +
      'Amparo describe lo que registras. No hace diagnósticos y no es un método anticonceptivo.',
    highlights: [
      'Almacenamiento solo local: los datos de tu ciclo nunca salen de tu iPhone, sin cuentas ni servidores',
      'Registra síntomas, estados de ánimo y fases del ciclo con una interfaz tranquila y sin juicios',
      'Patrones que describen tus propios ritmos: nunca un diagnóstico, nunca un anticonceptivo',
    ],
    price: 'US$4.99 (el precio varía según el país)',
    requires: 'iOS 17.6 o posterior',
    releases: {
      '1.1': {
        version: {
          currentFeatures: [
            'Fuera del respaldo de iCloud de forma predeterminada, para que tus datos se queden en tu iPhone a menos que elijas otra cosa',
            'Pasar a un iPhone nuevo: una transferencia cifrada por AirDrop con un código de un solo uso, sin nube de por medio',
            'Trae tu historial desde la app Salud de Apple, Clue o Flo, leído en tu iPhone y nunca subido',
            'Un resumen para la consulta médica: un PDF con tus ciclos, patrones y temperaturas para compartir con un profesional de la salud',
            'Tus patrones: cuándo suelen llegar tus síntomas, con un aviso opcional la mañana anterior',
            'Modo discreto para las notificaciones y la pantalla bloqueada, además de iconos que no parecen de una app del ciclo',
            'Conservar mi historial: elimina automáticamente los registros más antiguos que el plazo que elijas',
            'Un widget de registro rápido para tu periodo y tus síntomas, directo en la pantalla de inicio',
            'Predicciones rehechas con niveles de confianza y rangos, y la ovulación confirmada por la temperatura',
            'Un nuevo diseño: colores que siguen tu ciclo, animaciones divertidas y soporte para texto más grande',
            'Un nuevo icono de la app, con versiones oscura, con tinte y transparente para tu pantalla de inicio',
            'Siri no habla de tu ciclo mientras tu iPhone está bloqueado',
          ],
          nextFeatures: [
            'Amparo en español: cada pantalla, los widgets y Siri',
            'Tus patrones, de cerca: cada ciclo, lo que suele venir con un síntoma y tu ánimo esos días',
            'El cálculo de tu próximo periodo a partir del aumento de temperatura confirmado, hecho en tu iPhone',
            'Cuatro estilos: Medianoche, Luz de día, Libreta y Sencillo, con widgets y la Actividad en vivo a juego',
            'Un control para el Centro de control, la pantalla bloqueada y el botón de acción',
            'Widgets pensados para el modo En espera',
            'Mejor soporte para VoiceOver, Control por voz y texto grande, con gráficas que puedes escuchar',
            'Enviar comentarios desde Configuración, con tu propia app Mail',
          ],
        },
      },
      '1.2': {
        version: {
          currentFeatures: [
            'Toda la app en inglés y en español, según el idioma de tu iPhone, con los widgets y Siri incluidos',
            'Fuera del respaldo de iCloud de forma predeterminada, para que tus datos se queden en tu iPhone a menos que elijas otra cosa',
            'Pasar a un nuevo iPhone: una transferencia cifrada por AirDrop con un código de un solo uso, sin nube de por medio',
            'Trae tu historial desde la app Salud de Apple, Clue o Flo, leído en tu iPhone y nunca subido',
            'Tus patrones: cuándo suelen llegar tus síntomas, cada uno ciclo a ciclo, y un aviso opcional la mañana anterior',
            'Predicciones con niveles de confianza y rangos, la ovulación confirmada por la temperatura y el cálculo de tu próximo periodo a partir de ese aumento',
            'Un resumen para la consulta médica: un PDF con tus ciclos, patrones y temperaturas para compartir con un profesional de la salud',
            'Modo discreto para las notificaciones y la pantalla bloqueada, además de iconos que no parecen de una app del ciclo',
            'Conservar mi historial: elimina automáticamente los registros más antiguos que el plazo que elijas',
            'Cuatro estilos: Medianoche, Luz de día, Libreta y Sencillo, con widgets y la Actividad en vivo a juego',
            'Widgets para la pantalla de inicio, la pantalla bloqueada y el modo En espera, además de un control para el Centro de control y el botón de acción',
            'Soporte para VoiceOver, Control por voz y texto grande, con gráficas que puedes escuchar',
            'Siri no habla de tu ciclo mientras tu iPhone está bloqueado',
          ],
          nextFeatures: [
            'La temperatura en grados Celsius o Fahrenheit, según la región de tu iPhone hasta que elijas una unidad',
            'Colores más intensos y textos más claros con Aumentar contraste activado, en la app, los widgets y la Actividad en vivo',
            'Notas de patrones: una nota opcional cuando tus ciclos empiezan a acortarse, a alargarse o a variar más',
            'Hecha para el iPhone Duo: al abrirlo, Inicio, Calendario y Análisis se reparten en dos columnas',
            'Tus temperaturas en la exportación CSV, con su unidad',
          ],
        },
      },
      '1.3': {
        version: {
          currentFeatures: [
            'Toda la app en inglés y en español, según el idioma de tu iPhone, con los widgets y Siri incluidos',
            'Fuera del respaldo de iCloud de forma predeterminada, para que tus datos se queden en tu iPhone a menos que elijas otra cosa',
            'Pasar a un nuevo iPhone: una transferencia cifrada por AirDrop con un código de un solo uso, sin nube de por medio',
            'Trae tu historial desde la app Salud de Apple, Clue o Flo, leído en tu iPhone y nunca subido',
            'Tus patrones: cuándo suelen llegar tus síntomas, cada uno ciclo a ciclo, y un aviso opcional la mañana anterior',
            'Notas de patrones: una nota opcional cuando tus ciclos empiezan a acortarse, a alargarse, a variar más o pasan 60 días sin periodo',
            'Predicciones con niveles de confianza y rangos, la ovulación confirmada por la temperatura y el cálculo de tu próximo periodo a partir de ese aumento',
            'La temperatura en grados Celsius o Fahrenheit, según la región de tu iPhone hasta que elijas una unidad',
            'Un resumen para la consulta médica: un PDF con tus ciclos, patrones y temperaturas para compartir con un profesional de la salud',
            'Modo discreto para las notificaciones y la pantalla bloqueada, además de iconos que no parecen de una app del ciclo',
            'Conservar mi historial: elimina automáticamente los registros más antiguos que el plazo que elijas',
            'Cuatro estilos: Medianoche, Luz de día, Libreta y Sencillo, con widgets y la Actividad en vivo a juego',
            'Widgets para la pantalla de inicio, la pantalla bloqueada y el modo En espera, además de un control para el Centro de control y el botón de acción',
            'Hecha para el iPhone Duo: al abrirlo, Inicio, Calendario y Análisis se reparten en dos columnas',
            'VoiceOver, Control por voz, texto grande y Aumentar contraste, con gráficas que puedes escuchar',
            'Siri no habla de tu ciclo mientras tu iPhone está bloqueado',
          ],
          nextFeatures: [
            'Notas de perimenopausia: si así lo eliges, una revisión de si la duración de tus ciclos muestra los patrones que los profesionales de la salud usan para describir la transición a la menopausia, con las fechas en que se basan',
            'Si también tienes activadas las Notas de patrones, una nota cuando uno de esos patrones aparezca por primera vez',
            'Una página en el Resumen para la consulta médica con lo que encontraron las Notas de perimenopausia y los criterios en que se basan',
          ],
        },
      },
      '1.4': {
        version: {
          currentFeatures: [
            'Toda la app en inglés y en español, según el idioma de tu iPhone, con los widgets y Siri incluidos',
            'Fuera del respaldo de iCloud de forma predeterminada, para que tus datos se queden en tu iPhone a menos que elijas otra cosa',
            'Pasar a un nuevo iPhone: una transferencia cifrada por AirDrop con un código de un solo uso, sin nube de por medio',
            'Trae tu historial desde la app Salud de Apple, Clue o Flo, leído en tu iPhone y nunca subido',
            'Tus patrones: cuándo suelen llegar tus síntomas, cada uno ciclo a ciclo, y un aviso opcional la mañana anterior',
            'Notas de patrones: una nota opcional cuando tus ciclos empiezan a acortarse, a alargarse, a variar más o pasan 60 días sin periodo',
            'Notas de perimenopausia: si así lo eliges, una revisión de si la duración de tus ciclos muestra los patrones que los profesionales de la salud usan para describir la transición a la menopausia, con las fechas en que se basan, en Análisis y en el Resumen para la consulta médica',
            'Predicciones con niveles de confianza y rangos, la ovulación confirmada por la temperatura y el cálculo de tu próximo periodo a partir de ese aumento',
            'La temperatura en grados Celsius o Fahrenheit, según la región de tu iPhone hasta que elijas una unidad',
            'Un resumen para la consulta médica: un PDF con tus ciclos, patrones y temperaturas para compartir con un profesional de la salud',
            'Modo discreto para las notificaciones y la pantalla bloqueada, además de iconos que no parecen de una app del ciclo',
            'Conservar mi historial: elimina automáticamente los registros más antiguos que el plazo que elijas',
            'Cuatro estilos: Medianoche, Luz de día, Libreta y Sencillo, con widgets y la Actividad en vivo a juego',
            'Widgets para la pantalla de inicio, la pantalla bloqueada y el modo En espera, además de un control para el Centro de control y el botón de acción',
            'Hecha para el iPhone Duo: al abrirlo, Inicio, Calendario y Análisis se reparten en dos columnas',
            'VoiceOver, Control por voz, texto grande y Aumentar contraste, con gráficas que puedes escuchar',
            'Siri no habla de tu ciclo mientras tu iPhone está bloqueado',
          ],
          nextFeatures: [
            'Diseñada para el iPhone Duo: al abrirlo, cada pestaña se reparte en dos columnas, con todo el registro del día en una sola pantalla',
            'El Calendario muestra todo lo que registraste en un día junto al mes',
          ],
        },
      },
      '1.5': {
        version: {
          currentFeatures: [
            'Toda la app en inglés y en español, según el idioma de tu iPhone, con los widgets y Siri incluidos',
            'Fuera del respaldo de iCloud de forma predeterminada, para que tus datos se queden en tu iPhone a menos que elijas otra cosa',
            'Pasar a un nuevo iPhone: una transferencia cifrada por AirDrop con un código de un solo uso, sin nube de por medio',
            'Trae tu historial desde la app Salud de Apple, Clue o Flo, leído en tu iPhone y nunca subido',
            'Tus patrones: cuándo suelen llegar tus síntomas, cada uno ciclo a ciclo, y un aviso opcional la mañana anterior',
            'Notas de patrones: una nota opcional cuando tus ciclos empiezan a acortarse, a alargarse, a variar más o pasan 60 días sin periodo',
            'Notas de perimenopausia: si así lo eliges, una revisión de si la duración de tus ciclos muestra los patrones que los profesionales de la salud usan para describir la transición a la menopausia, con las fechas en que se basan, en Análisis y en el Resumen para la consulta médica',
            'Predicciones con niveles de confianza y rangos, la ovulación confirmada por la temperatura y el cálculo de tu próximo periodo a partir de ese aumento',
            'La temperatura en grados Celsius o Fahrenheit, según la región de tu iPhone hasta que elijas una unidad',
            'Un resumen para la consulta médica: un PDF con tus ciclos, patrones y temperaturas para compartir con un profesional de la salud',
            'Modo discreto para las notificaciones y la pantalla bloqueada, además de iconos que no parecen de una app del ciclo',
            'Conservar mi historial: elimina automáticamente los registros más antiguos que el plazo que elijas',
            'Cuatro estilos: Medianoche, Luz de día, Libreta y Sencillo, con widgets y la Actividad en vivo a juego',
            'Widgets para la pantalla de inicio, la pantalla bloqueada y el modo En espera, además de un control para el Centro de control y el botón de acción',
            'Diseñada para el iPhone Duo: al abrirlo, cada pestaña se reparte en dos columnas, con todo el registro del día en una sola pantalla',
            'El Calendario muestra todo lo que registraste en un día junto al mes',
            'VoiceOver, Control por voz, texto grande y Aumentar contraste, con gráficas que puedes escuchar',
            'Siri no habla de tu ciclo mientras tu iPhone está bloqueado',
          ],
          nextFeatures: [
            'Lo siguiente aún está por decidirse. Sea lo que sea, tus datos se quedarán en tu iPhone.',
          ],
        },
      },
    },
  },
};
