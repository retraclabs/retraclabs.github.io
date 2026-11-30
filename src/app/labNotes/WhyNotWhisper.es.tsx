import React from 'react';
import { BarChart, Code, Command, DataTable, Note, Quote, Section, Strong, Subhead, Win } from './kit';

/* "Choosing a Speech Engine" in Spanish (November 29, 2026), section for
   section with WhyNotWhisper.tsx. Edit the English, then this, in the same
   commit; the numbers have to match the English exactly. Mexican Spanish, like
   the rest of the site, with a decimal point (14.78%) and Apunte's own Spanish
   names for its controls («Revisar líneas dudosas»). What Whisper wrote in
   English stays in English, with the Spanish beside it. Title, standfirst, and
   dateline are in the registry (./index.ts). */

export const WhyNotWhisperEs = () => (
  <>
    <div className="space-y-5">
      <p>
        Whisper cambió lo que el reconocimiento de voz abierto podía hacer. Maneja acentos, ruido y palabras poco
        comunes mejor que todo lo que vino antes, es abierto de verdad, y las aplicaciones hechas con él, MacWhisper
        entre ellas, son buen software hecho por gente a la que le importa. Las hemos usado y las recomendamos para
        mucho trabajo.
      </p>
      <p>
        Así que esta página no argumenta que Whisper sea peor. Es el relato de una disyuntiva que medimos y del lado
        que elegimos. Son afirmaciones distintas, y la diferencia importa.
      </p>
    </div>

    <Section title="Cómo hicimos las pruebas">
      <p>
        Dos grabaciones, las dos difíciles de verdad: con volumen bajo, dos personas, una habitación en vez de un
        estudio. Volumen medio medido de <Code>−29.8 dB</Code> y <Code>−32.3 dB</Code>, con un rango de sonoridad de
        22 LU, cuando el habla normal ronda entre 5 y 10. Una persona cerca del micrófono y otra al otro lado de la
        habitación. Así suenan las grabaciones reales.
      </p>
      <p>
        Usamos una transcripción de MacWhisper como referencia y medimos contra ella la tasa de error de palabras con
        una alineación de Levenshtein estándar. Esa elección <em>favorece</em> a Whisper a propósito: MacWhisper usa
        Whisper, así que los motores basados en Whisper deberían parecerse más a la referencia de entrada.
      </p>
    </Section>

    <Section title="Resultado 1: una conversación de 64 minutos">
      <BarChart
        title="Palabras captadas"
        qualifier="conversación de 64 minutos"
        bars={[
          { label: 'Apunte', value: 8622, display: '8,622 palabras', tone: 'product' },
          { label: 'MacWhisper', value: 8359, display: '8,359 palabras' },
        ]}
        notes={[
          'Apunte captó un 3.1% más de lo que se dijo.',
          'Solo faltó el 2.0% de la referencia en la transcripción de Apunte.',
        ]}
        caption="Contenido captado, conversación de 8,128 palabras. Más es mejor."
      />
      <p>
        Apunte captó <Win>un 3.1% más</Win> que la referencia basada en Whisper, y solo omitió
        el <Strong>2.0%</Strong> de ella. La divergencia total fue del 12.9%, pero ese número es, sobre todo, los dos
        sistemas en desacuerdo en pasajes difíciles, no uno de ellos fallando.
      </p>

      <Subhead>¿La diferencia? Apunte es literal</Subhead>
      <p>
        Whisper está entrenado para producir transcripciones fáciles de leer. Limpia tropiezos, repeticiones y
        arranques en falso. Apunte reporta lo que de verdad se dijo, con palabras repetidas y arranques en falso
        incluidos (una línea como <Code>“Yo, yo nada más fui a revisar”</Code>), donde Whisper entrega prosa limpia.
      </p>
      <Quote>
        Para notas, entrevistas y cualquier registro del que quizá tengas que depender, las dudas y las
        autocorrecciones son señal. Una transcripción que se lee con más fluidez <em>porque las descartó</em> es un
        peor registro.
      </Quote>
    </Section>

    <Section title="Resultado 2: el pasaje más difícil">
      <p>
        Un tramo de 90 segundos de conversación en voz baja y con voces encimadas, justo el tipo de pasaje en el que
        fallan los reconocedores de voz. Pasamos por él a Apunte y a dos modelos de Whisper.
      </p>
      <BarChart
        title="Tasa de error de palabras"
        qualifier="menos es mejor"
        bars={[
          { label: 'Apunte (Apple, en el dispositivo)', value: 14.78, display: '14.78%', tone: 'product' },
          { label: 'WhisperKit distil-large-v3', value: 16.52, display: '16.52%' },
          { label: 'WhisperKit large-v3', value: 26.96, display: '26.96%' },
        ]}
        notes={['Medido contra una referencia de MacWhisper, una comparación sesgada a favor de Whisper.']}
        caption="Tasa de error de palabras en un pasaje de 115 palabras de habla en voz baja y con voces encimadas."
      />
      <p>
        En este pasaje, el reconocedor de Apple obtuvo el mejor resultado. El modelo más grande de Whisper obtuvo el
        peor, y omitió 21 de las 115 palabras de la referencia. Vale la pena aclarar que corrimos estos modelos sin
        ajustes. Una aplicación dedicada a Whisper agrega detección de actividad de voz y reintentos con otra
        temperatura precisamente para esto, y la transcripción de MacWhisper del mismo audio, la que usamos como
        referencia, es visiblemente mejor que lo que obtuvimos de WhisperKit sin ajustar. Buena parte de la brecha
        aquí es ingeniería del proceso, no el modelo.
      </p>
    </Section>

    <Section title="La disyuntiva">
      <p>
        En una de las pruebas, el modelo más grande de Whisper terminó su transcripción con un{' '}
        <Strong>“Thank you.”</Strong> («Gracias»). Nadie lo dijo. Es una característica documentada de la
        arquitectura: Whisper es un modelo de secuencias que predice el texto probable, así que ante un casi silencio
        a veces predice algo verosímil.
      </p>
      <p>
        Esa misma propiedad es la fuente de su fuerza. Apoyarse en el modelado del lenguaje es justo lo que le
        permite a Whisper recuperar una frase de un audio demasiado degradado para descifrarla por el sonido, y en un
        pasaje de esta prueba hizo precisamente eso donde el reconocedor de Apple no pudo. <Strong>No se obtiene una
        cosa sin la otra.</Strong> Es un diseño coherente, no un defecto.
      </p>
      <p>Qué lado de esa disyuntiva conviene depende del trabajo. Los dos motores fallan de forma distinta:</p>
      <DataTable
        columns={['Motor', 'Cómo falla', '¿Puedes detectarlo?']}
        rowHeaders
        rows={[
          ['Apunte', 'Oye mal una palabra, por lo general de forma visible, a veces como otra que suena natural', 'Casi siempre; a menudo se ve mal'],
          ['Whisper', 'Puede generar una oración fluida', 'Es más difícil; se lee como correcta'],
        ]}
      />
      <p>
        Una frase confusa se delata sola; una inventada, no. Pero no toda palabra mal oída sale confusa: en nuestra
        segunda grabación, “to a hundred milligrams” («a cien miligramos») salió como “200 milligrams” («200
        miligramos») en todos los motores que probamos, incluido el de Apple, y se lee perfectamente bien. Solo
        escuchar lo detecta, y por eso los números merecen una segunda escucha, se vea como se vea la transcripción.
        Para subtitular un podcast, una lectura fluida vale más, y una frase inventada de vez en cuando no hace daño.
        Para un registro del que quizá tengas que depender después, como una entrevista, una reunión o una sesión,
        preferimos equivocarnos a la vista que a escondidas. Ese es el criterio detrás de Apunte, y hay gente
        razonable que hace otros productos y llega a otra conclusión.
      </p>
    </Section>

    <Section title="Mediciones finales">
      <p>
        Un error que puedes ver tiene remedio. Uno que no puedes ver, no. Así que les hicimos una pregunta a los dos
        motores: <Strong>cuando te equivocas, ¿lo sabes?</Strong>
      </p>
      <p>
        El reconocedor de Apple reporta una puntuación de confianza para cada segmento. En el pasaje más difícil de
        nuestra muestra, los tres segmentos con errores importantes obtuvieron <Strong>0.13, 0.26 y 0.42</Strong>.
        Todos los segmentos correctos obtuvieron 0.57 o más. El peor error del archivo tuvo la confianza más baja del
        archivo.
      </p>
      <BarChart
        title="Confianza por segmento (Apple)"
        qualifier="0–1, más alto = más seguro"
        max={1}
        threshold={{ value: 0.5, label: '0.5: umbral de revisión' }}
        bars={[
          { label: 'Incorrecto', value: 0.13, display: '0.13', tone: 'bad' },
          { label: 'Incorrecto', value: 0.26, display: '0.26', tone: 'bad' },
          { label: 'Incorrecto', value: 0.42, display: '0.42', tone: 'bad' },
          { label: 'Correcto', value: 0.57, display: '0.57', tone: 'good' },
          { label: 'Correcto', value: 0.82, display: '0.82', tone: 'good' },
          { label: 'Correcto', value: 0.97, display: '0.97', tone: 'good' },
        ]}
        notes={['Los errores quedan por debajo de la línea. El texto correcto queda por encima.']}
        caption="En esta muestra, la confianza separa con claridad lo correcto de lo incorrecto."
      />
      <p>
        Hicimos la misma prueba con Whisper. También reporta confianza, como una probabilidad logarítmica promedio.
        En la prueba en la que agregó <Strong>“Thank you.”</Strong> a una grabación en la que nadie lo dijo, esa
        oración inventada obtuvo <Strong>−0.209</Strong>.
      </p>
      <p>
        El habla transcrita correctamente en la misma prueba obtuvo <Strong>−0.204</Strong>.
      </p>
      <BarChart
        title="La confianza de Whisper"
        qualifier="probabilidad logarítmica promedio, más cerca de 0 = más seguro"
        max={1}
        scale={Math.exp}
        bars={[
          { label: 'Habla transcrita correctamente', value: -0.204, display: '−0.204', tone: 'good' },
          { label: '“Thank you.” (nunca se dijo)', value: -0.209, display: '−0.209', tone: 'bad' },
        ]}
        notes={[
          'La oración inventada tuvo tanta confianza como la transcripción correcta.',
          'Su probabilidad de que no hubiera habla fue de 0.00: el modelo estaba seguro de que alguien habló.',
        ]}
        caption="La propia confianza de Whisper no distinguió lo inventado de lo transcrito."
      />
      <p>
        Hay una razón estructural para esto. Whisper puntúa un <em>bloque</em> de audio, no una línea: en nuestra
        prueba, cinco segmentos seguidos compartieron exactamente la misma puntuación de −0.602. Ni siquiera en
        principio puede decirte cuál línea de un pasaje es la poco confiable.
      </p>
      <p>
        Esta es la diferencia que lo decidió para nosotros. Los dos motores cometen errores. Los de Apple son
        palabras equivocadas donde estaban los sonidos, y en esta grabación su confianza apuntó directo a ellos. El
        peor de Whisper fue una oración que nadie dijo, entregada con la misma seguridad que la verdad.
      </p>
      <p>
        Aunque la confianza no siempre marca el camino. En una segunda grabación, una lectura de 11.5 minutos de un
        guion clínico ficticio, los tres segmentos incorrectos de Apple obtuvieron 0.72, 0.93 y 0.93, y ningún
        segmento quedó por debajo de 0.5. Lo que se sostuvo en las dos grabaciones es lo que más importa: el
        reconocedor de Apple no inventó nada, y Whisper sí, otra vez.
      </p>
    </Section>

    <Section title="Lo que construimos encima">
      <p>
        Como la señal de confianza es útil, Apunte la muestra. Activa «Revisar líneas dudosas» y cada línea de la que
        el reconocedor no estaba seguro queda marcada, con un control para recorrerlas en orden. Es una pista, no una
        garantía: una palabra equivocada puede llegar con confianza alta, así que todo lo que importe, un nombre, un
        número, una dosis, vale la pena compararlo con el audio, que se reproduce con un clic.
      </p>
      <p>
        El umbral es 0.5, elegido a partir de las mediciones de arriba y no al tanteo. En nuestra primera grabación
        de prueba marcó exactamente los segmentos incorrectos y ninguno de los correctos; en la segunda no marcó
        ninguno de los tres errores.
      </p>
    </Section>

    <Section title="Velocidad">
      <BarChart
        title="Velocidad"
        qualifier="× más rápido que el tiempo real, más es mejor"
        bars={[
          { label: 'Apunte', value: 71, display: '71×', tone: 'product' },
          { label: 'distil-large-v3', value: 4.4, display: '4.4×' },
          { label: 'large-v3', value: 1.4, display: '1.4×' },
        ]}
        notes={['Más 93–228 segundos para cargar los pesos de Whisper antes de transcribir una sola palabra.']}
        caption="Velocidad de transcripción con el mismo audio, en la misma máquina."
      />
      <p>
        Una hora de audio le toma a Apunte menos de un minuto. La misma hora con el modelo más grande de Whisper toma
        unos cuarenta y tres, sin contar los cuatro minutos que tarda en cargar el modelo.
      </p>
    </Section>

    <Section title="Donde Whisper es mejor">
      <p>
        En la frase más difícil de nuestra muestra, en voz baja, con voces encimadas y dos personas hablando a la
        vez, <Code>distil-large-v3</Code> recuperó bien las palabras donde el reconocedor de Apple las convirtió en
        una frase totalmente distinta. Whisper simplemente la entendió mejor.
      </p>
      <p>
        No es poca cosa, y si tus grabaciones son difíciles de forma constante, es una razón real para elegir una
        herramienta basada en Whisper. Vino con más errores en otras partes de nuestra muestra y con un costo de
        velocidad considerable, pero en el problema específico del <em>mal audio</em>, el enfoque de Whisper tiene una
        ventaja genuina sobre el de Apple.
      </p>
    </Section>

    <Section title="Lo que de verdad mejora la precisión">
      <p>
        También probamos preprocesar el audio con compresión de rango dinámico para subir las voces bajas, lo que
        elevó el volumen medio de −29.8 dB a −19.9 dB. Cambió el número de palabras en un <Strong>0.2%</Strong>. El
        reconocedor ya estaba oyendo el audio.
      </p>
      <Quote>
        La mayor mejora disponible no es un modelo, sino un micrófono. En una grabación con un rango de sonoridad de
        22 LU, una de las personas habla cerca del ruido de fondo. Un micrófono de superficie colocado entre dos
        personas hará más por la precisión que cualquier motor que probamos.
      </Quote>
    </Section>

    <Section title="Lo que se desprende de la elección">
      <DataTable
        columns={['', 'Apunte', 'Apps basadas en Whisper']}
        rowHeaders
        rows={[
          ['Descarga del modelo', <Win>Ninguna, viene con macOS</Win>, '~1.5 GB de un servidor de terceros'],
          ['Acceso a la red', <Win>Ningún permiso de red</Win>, 'Necesario para descargar los pesos'],
          ['Una hora de audio', <Win>Menos de un minuto</Win>, '10–45 minutos'],
          ['Puede inventar texto', <Win>No</Win>, 'A veces, por diseño'],
        ]}
      />
      <p>
        Como Apunte usa el reconocedor que ya viene en macOS, sale sin el permiso de red saliente, así que la app no
        puede transmitir tu audio a ningún lado. No tienes que creerlo a ciegas:
      </p>
      <Command>codesign -d --entitlements - /Applications/Apunte.app</Command>
      <p>
        En esa salida no aparece ningún permiso de red. Esa garantía es consecuencia directa de usar el reconocedor
        que ya está en macOS: la tenemos gracias a la elección que se describe aquí, y no está al alcance de una app
        que tiene que descargar los pesos de un modelo. Es una limitación del enfoque, no una crítica a las apps que
        lo siguen.
      </p>
    </Section>

    <Section title="Método y límites">
      <Note>
        Medido el 13 de septiembre de 2026 en una Mac con Apple M4 Max, 48 GB de memoria y macOS 26.6.2. Del lado de
        Apple está el reconocedor en el dispositivo que viene con esa versión de macOS. Del lado de Whisper está
        WhisperKit 1.1.0 (argmax-oss-swift) con los modelos large-v3 y distil-large-v3. Los dos motores corrieron en
        la misma máquina con el mismo audio.
      </Note>
      <Note>
        La tasa de error de palabras se calculó con una alineación de Levenshtein contra una transcripción de
        referencia de MacWhisper, que <em>no</em> es una referencia verificada por personas, así que estas cifras
        miden la divergencia respecto a MacWhisper, no la precisión absoluta. La comparación de 64 minutos abarca
        8,128 palabras; la del pasaje difícil abarca 115 palabras y es una muestra pequeña, y los hallazgos sobre la
        confianza vienen de dos grabaciones que no coinciden, así que no presentamos ninguno como una ley general. La
        confianza de Whisper se reporta como una probabilidad logarítmica promedio sobre un bloque, que no se puede
        comparar directamente con la puntuación por segmento de Apple; comparamos cada motor con su propio rango, no
        uno contra otro.
      </Note>
      <Note>
        Los modelos de Whisper corrieron con WhisperKit sin ajustes propios de detección de actividad de voz, que una
        aplicación dedicada a Whisper probablemente agregaría; un proceso ajustado obtendría mejores resultados que
        estas cifras.
      </Note>
      <Note>
        Revisado de nuevo el 22 de septiembre de 2026, después de actualizar a macOS 27.0: el reconocedor de Apple
        volvió a correr sobre el mismo pasaje de 90 segundos contra la misma referencia y dio el mismo resultado
        palabra por palabra (12 sustituciones, 5 omisiones, ninguna inserción, 14.78%), así que la actualización no
        cambió su resultado con este material. Ese mismo día, una segunda grabación completa de 71 minutos tuvo una
        divergencia del 14.8% respecto a una referencia de MacWhisper, con un 2.1% más de palabras captadas que la
        referencia y el 2.8% de ella omitido, en línea con el Resultado 1. Repetiremos esta comparación conforme se
        actualicen los modelos de Apple y de OpenAI.
      </Note>
      <Note>
        Publicamos los números que salieron en nuestra contra junto a los que salieron a favor. Si encuentras un
        error en esta metodología,{' '}
        <a
          href="mailto:retrac.labs@gmail.com"
          className="underline decoration-2 underline-offset-2 hover:text-white light:hover:text-zinc-900 transition-colors"
        >
          nos gustaría saberlo
        </a>
        , y si estás eligiendo entre herramientas de transcripción, preferimos que elijas la adecuada para tu trabajo
        a que elijas la nuestra.
      </Note>
    </Section>
  </>
);
