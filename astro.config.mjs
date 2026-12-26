// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITIO } from './src/lib/dominio.ts';
import { anunciableEnElSitemap } from './src/lib/superficies.ts';
import { fechaDeLaEntrada } from './tools/lib/cambios.ts';
import historialDelCorpus, { fechasDelSitemap } from './integraciones/historial.ts';
import cotejoDeCitas from './integraciones/cotejo.ts';
import clavesDeOrden from './integraciones/claves.ts';
import clasesDeCita from './integraciones/clases.ts';
import personajesDelCorpus from './integraciones/personajes.ts';
import formaDeLasColecciones from './integraciones/colecciones.ts';
import fichasDeObra from './integraciones/obras.ts';
import coberturaTipografica from './integraciones/cobertura.ts';
import rutasIndexablesDelCorpus from './integraciones/indexables.ts';
import tamañoDelDirectorioDeObras from './integraciones/directorios.ts';
import alcanceDesdeLaPortada from './integraciones/alcance.ts';

// El dominio no se escribe aquí: sale de `public/CNAME`, el fichero que el hospedaje
// exige, a través de `src/lib/dominio.ts`. La canónica de cada página y el sitemap lo
// derivan de `site`, así que el sitio se declara siempre donde de verdad responde.

/*
 * El puerto del servidor de desarrollo sale de `PORT` cuando viene puesto, y sigue siendo
 * 4321 cuando no. No es capricho del entorno: `playwright.config.ts` levanta su propio
 * servidor en 4321 con `reuseExistingServer: false`, así que una previsualización sentada
 * ahí rompería la puerta de las pruebas de extremo a extremo. Sólo afecta a `astro dev`;
 * `astro build` no abre ningún puerto.
 *
 * «Puesto» se decide por que la variable traiga un entero, y no por que el número sea
 * distinto de cero. `Number(process.env.PORT) || 4321` daba 4321 con `PORT=0`, y cero es
 * justamente el valor con el que se pide «dame un puerto libre»: quien lo declarase para
 * esquivar un 4321 ocupado se ataba al 4321 ocupado. Lo que no es un entero —cadena vacía
 * o texto— sí es «no puesto», y cae al valor por defecto en vez de arrastrar un `NaN`.
 *
 * `tests/servidor.mjs` lee `PUERTO` y **no** `PORT`, y esa diferencia es deliberada: si
 * leyera `PORT`, el servidor que levanta Playwright se ataría a otro puerto mientras su
 * `url` sigue esperando el 4321.
 */
const puertoDeclarado = process.env.PORT?.trim();
const PUERTO_DEL_SERVIDOR =
  puertoDeclarado !== undefined &&
  puertoDeclarado !== '' &&
  Number.isInteger(Number(puertoDeclarado))
    ? Number(puertoDeclarado)
    : 4321;

// https://astro.build/config
export default defineConfig({
  site: SITIO,

  /*
   * La barra final es parte de la ruta, y estas dos líneas van juntas.
   *
   * `format: 'directory'` publica `tema/la-vida/index.html` en vez de `tema/la-vida.html`,
   * y eso es lo que decide qué sirve el hospedaje. Con `'file'` respondía `/tema/la-vida`
   * y `/tema/la-vida/` daba **404**: ningún enlace del sitio la escribía con barra, pero
   * cualquiera pegado desde fuera con una barra de más caía en la página de error. Con
   * `'directory'`, GitHub Pages sirve la forma con barra y redirige la otra con un 301, así
   * que responden las dos y ninguna se pierde.
   *
   * `trailingSlash: 'always'` es la otra mitad, y sin ella el arreglo sale al revés: el
   * sitio seguiría anunciándose —canónica, sitemap, RSS— en la forma sin barra, que ahora
   * es la que redirige. Cada enlace interno pagaría un salto y la canónica apuntaría a una
   * URL que no sirve directa; el buscador acabaría indexando la forma con barra igual, pero
   * sin que nadie lo hubiera decidido. Los constructores de `src/lib/superficies.ts`
   * escriben esa misma forma, y `tests/unit/barra-final.test.ts` impide volver a la otra.
   */
  trailingSlash: 'always',

  server: { port: PUERTO_DEL_SERVIDOR },
  build: { format: 'directory' },

  vite: {
    build: {
      /*
       * AD-6, Historia 26.6 — ningún guion empaquetado va en línea.
       *
       * Astro mete en el HTML, como `<script type="module">` con cuerpo, el `<script>` procesado
       * de un componente que cabe en `assetsInlineLimit` (4 KiB por omisión). El filtro de los
       * Directorios cabría, y en línea contaría en `MAX_BYTES_DE_GUION` de `/autores/` y `/obras/`
       * y se repetiría en cada carga en vez de cachearse: tiene que ser un fichero de `/_astro/`,
       * en la lista cerrada de `src/lib/guiones.ts` con su tope. Así que para los `.js` se dice
       * `false` —nunca en línea—, y para lo demás `undefined`, que deja la regla por omisión.
       *
       * Comprobado en Astro 7.2.0: `shouldInlineScriptChunk` de
       * `astro/dist/core/build/plugins/plugin-scripts.js` pasa el código del guion y su nombre
       * de fichero a `shouldInlineAsset` (`plugins/util.js`), que llama a esta función y, si no
       * devuelve `undefined`, obedece. **Se reverifica al subir de versión**: si Astro dejara de
       * consultarla, el guion volvería a ir en línea, y lo diría `tests/unit/medicion.test.ts`,
       * que exige que ningún `<script type="module">` de `dist/` lleve cuerpo.
       *
       * NFR-7 — la hoja del Armazón va siempre en línea. Es la que trae los tokens, el cuerpo,
       * la cabecera y el pie: toda página la necesita para su primera pintura. Cabía en los
       * 4 KiB por omisión hasta que la cabecera de la 26.5 la llevó a 4.176 bytes, y entonces
       * salió a `/_astro/Armazon.*.css` y toda página —la portada incluida, que no pedía
       * ninguna hoja— ganó una petición que bloquea el pintado. En línea vuelve a ser lo que
       * era, y el peso de `dist/` el que midió la 24.2. Las hojas de cada página siguen la
       * regla por omisión. Lo vigila `tests/unit/obra-pagina.test.ts` («existe
       * `.enlace-en-tinta`»), que lee la regla en los `<style>` de la página: si el trozo
       * cambiara de nombre, volvería a salir a fichero y esa prueba se pondría en rojo.
       *
       * NFR-7, Épica 27 — la hoja de `/buscar/` va también en línea. Los selectores, el
       * Recuento, «Quitar los filtros» y «Mostrar 30 más» la llevaron a 4.956 bytes, salió a
       * `/_astro/buscar.*.css` y la primera pintura de la búsqueda pasó de 918 a 1.278 ms de
       * media (puerta de la 27.9, 2026-10-30): la hoja bloquea el pintado y main no pedía
       * ninguna. Es la hoja de una sola página, así que en línea no se repite en ninguna otra.
       */
      assetsInlineLimit: (fichero) =>
        fichero.endsWith('.js') ? false : /(^|\/)(Armazon|buscar)\.[\w-]+\.css$/.test(fichero) ? true : undefined,
    },
  },
  integrations: [
    /*
     * Historia 11.2 — ninguna Cita se publica sin aparecer en su documento.
     *
     * Va aquí porque es el único sitio por el que pasan todas las construcciones: una
     * Cita escrita a mano directamente en `corpus/citas/` cruza la misma puerta que una
     * sembrada. Rompe el build; no avisa.
     */
    cotejoDeCitas(),

    /*
     * Historia 12.2 — dos ficheros de Colección no pueden derivar el mismo identificador.
     *
     * Va aquí por lo mismo que el cotejo: un esquema juzga un fichero a la vez y esto es
     * una relación entre ficheros, que sin puerta se pierde en silencio.
     */
    formaDeLasColecciones(),

    /*
     * Historia 26.1 — todo Autor publicado tiene clave de orden, y toda clave tiene forma.
     *
     * La forma la juzga también el esquema, fichero a fichero; la presencia es una relación con
     * las Citas publicadas (`autoresPublicados`) y solo se puede ver aquí. Rompe nombrando el
     * fichero y la orden que la propone.
     */
    clavesDeOrden(),

    /*
     * Historia 35.1 — toda Cita publicada está en `corpus/clases-de-cita.yml` con su clase, y la
     * clase casa con los derechos de su dueño (`src/lib/clase.ts`).
     *
     * Es una relación entre ficheros —la Cita, su Autor y el registro—, que ningún esquema ve.
     * Rompe nombrando la Cita, la ficha y la orden que la anota.
     */
    clasesDeCita(),

    /*
     * Historia 35.2 — un Personaje no comparte slug con ningún Autor, activo o retirado, y toda
     * Cita que nombra un Personaje lo encuentra en `corpus/personajes/`. Relaciones entre
     * ficheros: rompe nombrando los dos.
     */
    personajesDelCorpus(),

    /*
     * Historia 22.1 — toda Obra publicada tiene Ficha de Obra (AD-25).
     *
     * Rompe por una Obra sin ficha, una forma reclamada dos veces, un prefijo de Autor que
     * no casa o un Autor que no existe; avisa por una ficha sin Citas.
     */
    fichasDeObra(),

    /*
     * Ninguna página se publica con un carácter que las fuentes declaradas abajo no sepan
     * componer.
     *
     * Va aquí, y no en el esquema de contenido, porque lo que se juzga es la página ya
     * compuesta: un carácter puede entrar por una Cita, por un rótulo de `src/lib/` o por
     * una plantilla, y solo el HTML final los tiene todos. Es la puerta que vuelve segura
     * la decisión de bajar `subsets` a `latin`: sin ella, una Cita con una `ő` se
     * publicaría componiéndose en Georgia a mitad de línea, sin que nada fallara ni
     * avisara.
     */
    coberturaTipografica(),

    /*
     * Historia 18.4 — captura la raíz del proyecto para la lectura del historial.
     *
     * No hace nada más. Está aquí porque `git log` imprime rutas relativas a la raíz del
     * repositorio y hay que cruzarlas contra las del Corpus: suponer que el directorio de
     * trabajo es la raíz solo funciona mientras lo sea. Astro la entrega en
     * `astro:config:setup`, que es de donde la toman también el cotejo y la forma de las
     * Colecciones.
     */
    historialDelCorpus(),

    sitemap({
      /*
       * Historia 12.1 — aquí no se decide nada.
       *
       * Este filtro tenía tres expresiones regulares propias —la paginación, `/buscar` y
       * `/kit`— y era el tercero de los tres sitios donde se declaraba si una superficie
       * es publicable. Que el sitemap tuviera su propia lista es lo que permitía que una
       * página se declarase `noindex` en el armazón y siguiera anunciándose aquí, o al
       * revés. Ahora consume la declaración única de `src/lib/superficies.ts`, la misma
       * de la que salen el `noindex` y el índice de la búsqueda propia.
       *
       * Ante una ruta que nadie ha declarado, `anunciableEnElSitemap` devuelve `false` en
       * vez de romper, y es deliberado: por aquí pasan también las páginas sonda que las
       * pruebas de build añaden al proyecto temporal —`tests/unit/aislamiento-de-revision.
       * test.ts`—, que no son superficies del sitio y no tienen por qué declararse. El
       * silencio nunca publica de más.
       *
       * Quien sí grita por una superficie sin declarar es `Armazon.astro`, que rompe el
       * build al construirla, y la que sostiene la garantía en el repositorio es la
       * comprobación estructural de `tests/unit/publicable-y-alcanzable.test.ts`: compara
       * los ficheros de `src/pages/` con las declaraciones y falla si sobra alguno. Este
       * filtro no es una puerta, y por eso no finge serlo.
       *
       * Esta línea sí está vigilada, y desde el camino que el CI recorre: la misma prueba
       * construye un sitio y coteja su `dist/sitemap-0.xml` contra lo que la declaración
       * dice anunciable. Borrarla dejaba antes el build, `astro check` y `npm test` en
       * verde mientras el sitio anunciaba `/buscar`, `/kit`, la 404 y las páginas 2+.
       */
      filter: anunciableEnElSitemap,

      /*
       * Historia 18.4 — el sitemap dice **cuándo** cambió cada superficie.
       *
       * Y sigue sin decidir **qué** se anuncia: eso es el `filter` de arriba, y son dos
       * preguntas distintas. La fecha es un atributo de lo ya anunciado, así que esto no
       * añade ni quita una sola entrada — devuelve siempre la que recibe, con un campo más
       * o con ninguno.
       *
       * **Cuando no hay fecha, se omite el campo.** Nunca la hora de construcción, ni un
       * valor por defecto, ni «hoy»: AD-12 reconstruye a diario, así que una fecha de build
       * declararía las 1.715 páginas como nuevas cada mañana y enseñaría al buscador a no
       * hacer caso del campo. Un sitemap sin `lastmod` es pobre; uno con 1.715 fechas
       * falsas es peor, porque quema la señal. De dónde sale la fecha —el historial del
       * repositorio, que es donde vive el Corpus— y qué compone cada superficie está en
       * `tools/lib/cambios.ts`; leerlo, en `integraciones/historial.ts`.
       *
       * **La portada es la primera en cumplir la regla**, y no una excepción a ella: rota
       * a diario sin commit, así que no hay ninguna fecha honesta que darle y sale sin el
       * campo. El porqué, en `tools/lib/cambios.ts`.
       */
      serialize: async (entrada) => {
        const fecha = fechaDeLaEntrada(await fechasDelSitemap(), entrada.url);
        return fecha === undefined ? entrada : { ...entrada, lastmod: fecha };
      },
    }),

    /*
     * Historia 22.4 — qué Obras se indexan (FR-52), y la comprobación de que el sitemap, los
     * `noindex` y Pagefind coinciden.
     *
     * Va **después** de `sitemap()` a propósito, y el orden es parte de la regla: en
     * `astro:build:start` declara la lista de rutas indexables en la instancia de
     * `src/lib/superficies.ts` que lee el `filter` de arriba —sin ella, el filtro rompe ante
     * una Obra en vez de adivinar—, y en `astro:build:done` lee el sitemap que la integración
     * de arriba acaba de escribir en ese mismo gancho.
     */
    rutasIndexablesDelCorpus(),

    /*
     * Historia 26.8 — NFR-5 con puerta: ninguna superficie de `rutasPublicadas` queda a más de
     * `MAX_SALTOS_DESDE_LA_PORTADA` saltos de la portada, y el `dist/` contiene el grafo del
     * modelo (`grafoDelModelo`).
     *
     * En `astro:build:done`, sobre el grafo de enlaces del `dist/` real sin lo que rota con la
     * jornada (`data-jornada`, `<template>`, `<noscript>`). Rompe nombrando cada superficie fuera
     * —con el Tema que cayó bajo su umbral— y cada arista que falta; si no, escribe una línea.
     */
    alcanceDesdeLaPortada(),

    /*
     * Historia 26.4 — cuánto pesa `/obras/`, que es una sola página con todas las Obras.
     *
     * En `astro:build:done` informa del tamaño de `dist/obras/index.html` y, si pasa de
     * `MAX_BYTES_DEL_DIRECTORIO_DE_OBRAS`, avisa de que toca reabrir paginarla. Nunca rompe.
     */
    tamañoDelDirectorioDeObras(),
  ],

  /*
   * UX-DR3 — las dos familias de DESIGN.md por la Fonts API.
   *
   * Solo el subconjunto `latin` y solo el estilo `normal`. Las dos restricciones se
   * miden en la Cita: cada cara que se declara aquí es un `.woff2` **precargado**, y los
   * precargados compiten por el ancho de banda en el camino crítico. Con `latin-ext` y
   * las cursivas eran ocho ficheros y 460 KiB; el LCP en móvil salía a 3,2 s con un HTML
   * de 22 KiB. Ahora son dos ficheros y ~99 KiB.
   *
   * Lo que se retiró no se usaba, y no es una apuesta:
   *
   * - `latin-ext` **no** cubre lo español. Este comentario decía lo contrario —que sin él
   *   «la eñe y las vocales acentuadas caerían al tipo de reserva»— y era falso: `ñ á é
   *   í ó ú ü`, las angulares « » y los signos de apertura ¿ ¡ viven todos en
   *   U+0000–U+00FF, que es `latin`. `latin-ext` empieza en U+0100 y cubre el polaco, el
   *   rumano o el húngaro, que el corpus no tiene.
   * - Las cursivas no las selecciona nadie. La familia serif se aplica a texto de Cita,
   *   nombre de Autor y nombre de Tema, y ninguna regla del sitio pide `font-style:
   *   italic`. Se descargaban cuatro caras que ningún elemento podía llegar a componer.
   *   `styles` va explícito en las dos familias porque su valor por omisión es
   *   `['normal', 'italic']`: Inter no declaraba estilos y traía cursivas igual.
   *
   * El peso es un rango y no una lista: el fichero es variable y Google sirve el mismo para
   * 400 y para 600. Con `[400, 600]` cada `@font-face` salía dos veces, igual salvo el peso, en
   * todas las páginas: 1,1 KB en cada una. El sitio sigue usando solo esos dos pesos.
   *
   * Que siga siendo verdad no depende de que alguien lo recuerde. `coberturaTipografica()`
   * —arriba, en `integrations`— rompe el build si una página publicada contiene un
   * carácter que las caras declaradas aquí no saben componer. Ampliar esta lista ensancha
   * la puerta sola: la puerta lee los `unicode-range` que este bloque emite, no una copia.
   */
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Source Serif 4',
      cssVariable: '--fuente-serif',
      subsets: ['latin'],
      weights: ['400 600'],
      styles: ['normal'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--fuente-sans',
      subsets: ['latin'],
      weights: ['400 600'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
