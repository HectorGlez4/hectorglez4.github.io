<!-- bmad:context -->
<!-- Verified 2026-08-17 against 372e23f. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Sabiduría de Bolsillo

Sitio panhispánico de citas célebres en español, estático, construido con Astro 7 sobre un corpus de dominio público en ficheros versionados. El sitio no tiene base de datos ni servidor de aplicación; el receptor de medición (`medicion/`, Worker de Cloudflare con D1) es un plano aparte que escribe y nunca se lee desde el sitio. La planificación vive en `_bmad-output/planning-artifacts/`, el contrato destilado en `_bmad-output/specs/`, y el seguimiento de historias en `_bmad-output/implementation-artifacts/sprint-status.yaml`.

## Policy

- Nunca edites a mano los artefactos de `_bmad-output/planning-artifacts/` ni de `_bmad-output/specs/` — vuelve a ejecutar la skill BMad que los produjo (`bmad-prd`, `bmad-architecture`, `bmad-ux`, `bmad-spec`, `bmad-create-epics-and-stories`); cada una deriva su salida del `.memlog.md` de su carpeta y un retoque a mano se pierde en la siguiente pasada.
- Nunca borres ficheros de `corpus/` para «limpiar» — git es el único almacén del contenido y no hay copia en otro sitio. Para retirar una Cita, muévela a `corpus/_revision/`.
- Las candidatas sin aprobar de `corpus/_revision/` **no se versionan** (decisión de Héctor, 2026-10-16): se regeneran con `tools/extraer.ts` desde `corpus/fuentes/`, que sí se versiona. Commitea con `git add -A corpus ':!corpus/_revision'` y `git add -u corpus/_revision`. Una Cita **retirada** que se mueve a `_revision/` sí es contenido: añádela a mano con `git add` o git perderá su única copia.
- Commitea los artefactos de planificación aparte y antes de empezar una historia, nunca en el mismo commit que el código.

## Where things are

- Antes de tocar `src/lib/` o `corpus/`: lee `_bmad-output/planning-artifacts/architecture/architecture-brainlySabiduria-2026-08-10/ARCHITECTURE-SPINE.md` — cada AD nombra la divergencia que impide.
- Qué construir y con qué contrato: `_bmad-output/specs/spec-brainlySabiduria/SPEC.md`, con sus companions en el frontmatter.
- Al implementar una historia: `_bmad-output/planning-artifacts/epics.md` tiene sus criterios de aceptación; marca el avance en `sprint-status.yaml`.
- Decisiones visuales y de comportamiento: `_bmad-output/planning-artifacts/ux-designs/ux-brainlySabiduria-2026-08-10/DESIGN.md` y `EXPERIENCE.md`. Mandan sobre cualquier maqueta.
- Orden de construcción y verificación de la v3: `GUIA-DE-ARRANQUE.md`, junto a la espina.

## Running and verifying

- El CI no ejecuta `npm run test:e2e`: las pruebas de Playwright solo corren en local, y lo hacen contra el sitio ya construido por `tests/servidor.mjs`, no contra `astro dev`. Desde la 23.2 ese sitio se construye con `MEDICION_ENDPOINT=http://localhost:8787/`, y el `webServer` levanta antes el receptor local (`npm run medicion -- local`: `wrangler dev` con D1 local): el puerto 8787 tiene que estar libre, y ninguna construcción de rama apunta al receptor de producción; `tests/e2e/receptor-local.spec.ts` comprueba que la Página de Cita pide su fichero de medición y que su vista llega al D1 local. La primera vez, sin conexión o con la caché de `npx` vacía, `npx --yes wrangler@4.151.1` se descarga dentro del plazo de 180 s del `webServer` —`wrangler` no es dependencia del proyecto, a propósito—; si no llega, córrelo una vez a mano (`npm run medicion -- local`) y repite. El D1 local (`medicion/.wrangler/`, sin versionar) acumula lo de cada pasada y se puede borrar entero.
- Itera por fichero de prueba: la suite unitaria serializa a propósito (`fileParallelism: false`) porque cada prueba lanza un `astro build`. En el CI se reparte entre máquinas: el trabajo `pruebas` de `publicar.yml` corre `npm test -- --shard=i/n` a la vez que `construir`, y sin los dos en verde no se despliega. Una prueba no puede contar con el `dist/` del repositorio ni con lo que dejó otro fichero.
- `astro check` abarca todo el repositorio, no solo el sitio: `medicion/` y las pruebas e2e entran en el mismo programa de TypeScript.
- El sitio en vivo lo sirve Cloudflare Workers desde el 2026-12-28, con la configuración de `alojamiento/` (`DESPLIEGUE.md` §8, AD-36). Ningún agente despliega ahí, toca el DNS ni crea sus credenciales: es de Héctor. Una familia de páginas nueva necesita su regla en `alojamiento/_redirects`.
- `npm run build` adelgaza las páginas entre Astro y Pagefind (`integraciones/adelgazar.ts`): acorta los `data-astro-cid-…` y minifica los guiones en línea, sin tocar ningún fichero que no sea HTML. `astro build` a secas no lo hace, así que en el `dist/` publicado un selector de prueba no puede depender de `data-astro-cid-` ni del texto literal de un guion.
- `npm run build` termina con `tsx integraciones/peso.ts`, tras Pagefind: mide `dist/` en bytes sin los cinco ficheros que rotan con la jornada, escribe sus siete líneas de cifras por stdout cuando hay algo que juzgar —sin `dist/`, con uno vacío o con uno que solo trae lo que rota no da cifras y sale con 1—, se para por encima de `TOPE_DE_FICHEROS_DE_DIST` —lo que limita Cloudflare, el alojamiento desde el 2026-12-28— y solo avisa si el peso pasa de `TECHO_DE_PESO_DE_GITHUB_PAGES`, la vuelta atrás: el peso ya no tiene tope (`src/lib/umbrales.ts`; DESPLIEGUE.md, «Los límites del alojamiento»). No es una integración de Astro: `construirConCorpus` corre `astro build` a secas y no lo ejecuta salvo con `conNpmRunBuild`. Los umbrales se rebajan en la copia, nunca en el árbol.

## Conventions that differ from defaults

- Nombra las entidades en español según el glosario del PRD §3: `Cita`, `Autor`, `Tema`, `Procedencia`, `Colección`. Nunca `quote`, `frase` ni `author`, tampoco en identificadores de código.
- Un campo opcional sin valor se omite del fichero; nunca cadena vacía ni `null`. La distinción entre procedencia completa, parcial y ausente es de presencia de campos.
- Ningún componente lleva valores literales de color o tipografía — usa los tokens de `DESIGN.md` como propiedades personalizadas de CSS, también para el peso (`--peso-regular`, `--peso-fuerte`) y el interlineado (`--interlineado-*`, el del token cuyo cuerpo toma la regla), tampoco en el atajo `font` ni en una cadena `style` (Historia 26.12). Las únicas excepciones son de `DESIGN.md` § Typography: el `line-height: 1` de las letras de salto (`LetrasDeSalto.astro`, `a`) y `--interlineado-autor` (1,4) en `.fila-de-bloque a`, en el `.titulo` de `ListaDeObras` y en el de `TarjetaDeObra`, y en el `.titulo-de-obra` de la portada (Historia 28.3); las vigila `tests/unit/tipografia-en-tokens.test.ts`, y otra la decide Héctor con `bmad-ux`.
- La familia serif se aplica solo a texto de Cita y a los nombres de Autor, Personaje, Tema y Colección.
- El texto de Cita solo se recorta con `recortarPorPalabra` de `src/lib/recorte.ts` y los topes de `src/lib/umbrales.ts` (`MAX_CARACTERES_DE_TARJETA_DE_CITA`, `MAX_CARACTERES_DE_TITULO_Y_META`): corta en la última palabra entera, cuenta puntos de código sin los saltos de verso y, en título y meta, pasa a una línea con `enUnaLinea` después de recortar (Historia 34.1), así que un título o una meta en verso pasa del tope en los « / » que suma, a propósito. El tope solo se rebasa cuando ni la primera palabra cabe (sale entera, con «…», o tal cual si es todo el texto). Ningún `slice`/`substring`/`substr` sobre texto de Cita en `src/` ni en `public/islas/`; lo vigila `tests/unit/recorte.test.ts`.
- El verso tiene **dos dueños** en las salidas, en `src/lib/verso.ts` (Historia 29.3): `versosDe` para lo que admite saltos y `enUnaLinea` (« / » entre versos) para lo que no —título de pestaña, meta descripción, `text` del JSON-LD, `description` del RSS—. El texto de una Cita lo pinta en el HTML **solo** `src/components/TextoDeCita.astro`, dentro del elemento de quien lo usa (Bloque de Cita, Tarjeta de Cita y material del Kit/lote): sin saltos emite `«{texto}»` tal cual, byte a byte como antes; con saltos, un `<span class="verso" style="display:block">` por verso con un espacio entre ellos (el que leen Pagefind y el nombre accesible) y el estilo en atributo, no en `<style>`. Nunca `<br>` en el Corpus ni « / » en el cuerpo de la página (`<main>`) o en un lienzo —en `<head>` sí, porque el título y la meta van por `enUnaLinea`—; ningún otro fichero de `src/` ni de `public/islas/` lee el salto (`tests/unit/verso.test.ts` enumera cada uso y nombra sus exenciones: los dos de `src/lib/biografia.ts`), salvo `src/lib/recorte.ts`, que lo compara carácter a carácter solo para no contarlo y para cortar delante de él, sin partirlo ni sustituirlo (Historia 34.1). Los dos repartos de los lienzos —`repartirEnLineas` de `src/lib/lienzo.ts` y el privado de `public/islas/imagen.js`, que no importa de `src/`— abren línea en cada salto y nunca unen dos versos. La Tarjeta Social de una Cita **en verso** que no cabe en 630 px baja al tramo siguiente, hasta `sm` (`cuerpoEnTarjeta` de `src/lib/tramos.ts`, decisión de Héctor del 2026-11-08); la prosa conserva su tramo, y si nada cabe el build se para nombrando la Cita. La Página de Cita, la Imagen y la Pieza no cambian de tramo.
- Todo lo que se pliega usa `src/components/Desplegable.astro` (Historia 34.0): un `<details>` nativo cerrado al cargar, con el rótulo como único texto del `<summary>` —sin `h1`…`h6` dentro—, sin guion ni `data-zona`; lo de dentro declara su zona como si no estuviera plegado. Ningún componente escribe su propio `<details>`. Un desplegable sin contenido no se pinta: quien lo usa no lo renderiza, y el componente, ante un `slot` ausente o sin contenido —en blanco, solo comentarios o elementos sin texto; un medio o un control sí cuentan—, detiene la construcción nombrando el rótulo, y también ante un rótulo ausente o en blanco. Su `<style>` solo nombra su propio marcado (se emite por el grafo de importaciones aunque no se renderice), y `tests/e2e/accesibilidad.spec.ts` barre cada superficie también con todos los `<details>` abiertos; desde la 34.2 la Página de Autor pinta uno (la Lista de Obras plegada), y la sonda de `tests/e2e/desplegable.spec.ts` (puerto 4404 libre) sigue barriendo los casos que el sitio aún no tiene. El primer consumidor no lo importa desde un componente compartido: lo pasa por prop (`pliegue` de `ListaDeObras.astro`), para que la hoja no llegue a las páginas que no pliegan.
- Un mensaje de estado («Copiado.», la búsqueda sin resultados de `/buscar/`, la imagen lista, el fallo del generador) se anuncia por una región `role="status"` que está en el marcado desde la carga, vacía y sin `hidden` (`.solo-para-lectores` de `tokens.css`; dentro del `<dialog>` si se anuncia con él abierto, porque lo de fuera es inerte). Para anunciar se vacía la región y se escribe el mensaje en el siguiente fotograma: el mismo texto escrito sobre sí mismo no se anuncia. Lo hace `anunciar` de `src/lib/anuncio.ts` —su único dueño—; una isla en línea lo lleva dentro por `guionQueAnuncia` y `set:html` (`define:vars` y `set:html` juntos pierden el cuerpo en Astro 7.2), y ningún guion en línea usa `requestAnimationFrame` fuera de él (Historia 23.1). Lo que cambia mientras se teclea —el recuento del filtro de los Directorios (que desde la 35.5 alcanza también la sección «Personajes» y la cuenta aparte), y el de `/buscar/` desde la 27.2— va por el **segundo ritmo**, `ritmoDeTecleo` del mismo `src/lib/anuncio.ts`: se escribe tras `PAUSA_DE_TECLEO_MS` (`src/lib/umbrales.ts`) sin teclear y solo si la frase cambió, y vaciar el campo vacía la región al momento (Historia 26.6); el de `/buscar/` tras un selector se escribe al llegar la búsqueda, también solo si cambió (Historia 27.2). Pestaña nueva solo para donar, compartir y comprar, con `AVISO_DE_PESTAÑA_NUEVA` de `src/lib/accesibilidad.ts` —su único dueño— oculto dentro del nombre accesible; todo lo demás, en la misma pestaña (Historia 22.10).
- La medición se llama `__medir(…)` a secas, nunca `window.__medir && …`: el arranque (`ARRANQUE_DE_MEDICION`) abre la cola en línea en toda página del armazón y es el único guion en línea que asigna `__medir`; el fichero `/medicion/{versión}.js` la vacía y la sustituye. Qué vista emite una página lo declara su superficie en `src/lib/superficies.ts` y sale al `data-vistas` del `<html>`; ninguna página la elige. La página 1 de toda Obra declara además, se indexe o no, la `vista-de-obra` (`vistaConMarca`, Historia 23.9), con su marca —`indexable` o `no-indexable`, de `MARCAS_DE_OBRA`— en el atributo `ATRIBUTO_DE_INDEXABLE` del `<html>`: la escribe `Armazon.astro` desde `consecuenciasDe`, de la misma lista de rutas indexables que su `noindex`, el fichero la lee una vez al activarse y la envía solo con la vista que declara la página —una `vista-de-obra` que pidiera una isla saldría con la marca nula—, y `astro:build:done` (`tools/lib/indexables.ts`) para la construcción si falta en una página 1 de Obra o trae un valor ajeno a `MARCAS_DE_OBRA`, contradice su `noindex`, aparece en otra página o no va junto a la `vista-de-obra` de `data-vistas`; ninguna isla la pide ni la lee, y no entra en SM-8. La `lectura` y el `primera` de cada acción los decide solo el fichero (Historia 23.5): ninguna isla los emite ni los calcula, ni conoce `METRICA_DE_ACCION`, y `__medir('lectura')` se descarta (`EVENTOS_SOLO_DEL_FICHERO`). Las dos acciones de citar (Historia 30.5) —`copiado-de-referencia`, al copiar una Referencia de «Cómo citar» en cualquiera de sus tres estilos, y `copiado-de-fragmento`, al copiar el Fragmento de «Inserta esta cita»— van fuera de `METRICA_DE_ACCION` y sin campos, y solo las pide la isla de Copiar de la Página de Cita, tras una copia buena y por la identidad del bloque (`data-inserta-esta-cita` o no); la lectura de la línea base las informa aparte, fuera del `acciones` de superficie y de toda tasa (`ACCIONES_DE_CITAR` de `tools/lib/lineaBase.ts`). Entraron retenidas en `PENDIENTES` de `tests/unit/vocabulario.test.ts` y se soltaron —a `EVENTOS_DEL_GUION`— en un commit aparte, tras desplegar el receptor desde la rama y commitear la huella: es el orden para todo evento nuevo que el guion aún no deba emitir. Las Marcas de llegada (`?de=` y `?via=`, `MARCAS_DE_LLEGADA`) las lee y las quita de la dirección solo el fichero, una vez y con el `history.state` que había (Historia 23.6), y viajan solo con las vistas que declara la página y con la lectura —una vista que pida una isla sale sin ellas—: ninguna isla las lee, y la única que escribe además en el historial es la de la búsqueda: solo `history.replaceState` con la marca de su búsqueda asentada (`MARCA_DE_BUSQUEDA_ASENTADA`, un booleano) en el objeto de estado, sin dirección, desde sus escuchas y nunca al analizarse, que corre antes que el fichero diferido (lo vigilan `tests/unit/medicion.test.ts` sobre `dist/` y, ejecutándola, el entorno simulado de `tests/unit/ayuda/busqueda.ts`). La `busqueda` y la `busqueda-sin-resultados` las emite solo esa isla al asentar un estado —enviar, pulsar un resultado, ocultarse; nunca por tecla ni por repintado— y una vez por estado y carga: qué emite, con qué tramo y si una llegada ya estaba registrada lo decide `asentamientoDeBusqueda` de `src/lib/medicion.ts`, que viaja a la isla por su texto con sus constantes del vocabulario (`ASENTAMIENTO_DE_BUSQUEDA`), y el fichero no descarta ninguna `busqueda` ni lee el historial (Historia 23.8). La `salida-interna` (Historia 23.7) la emite también solo el fichero, desde una única escucha de `click` en la ventana y en burbuja: un enlace del mismo origen a otra ruta, con el botón principal, sin modificador, sin `defaultPrevented`, sin `download` y sin abrir en otra pestaña; como mucho una por carga, detrás de la lectura, con la ruta y la zona y nada más —ni el destino ni el texto pulsado—, y `__medir('salida-interna')` se descarta. La zona la pinta el build en el **contenedor**, nunca en el `<a>`: `data-zona` con un valor de `ZONAS` del vocabulario —prop `zona: Zona` obligatoria en `TarjetaDeCita`, `Chips`, `Paginacion`, `ListaDeObras`, `RutasDeSalida` y `Atribucion`; atributo en los contenedores propios de cada página—, y lo exento lleva `data-sin-zona` con un motivo de `EXENCIONES_DE_ZONA` (`src/lib/medicion.ts`); la escucha toma la declaración más cercana al enlace, y lo que inserta una isla la hereda. Ninguna isla emite la salida ni lee zonas. Ningún guion en línea lleva datos de contenido —slug, texto, Obra—: van en `data-*` (exención nombrada: `ImagenDelKit`, hasta la 25.4). Lo que una página descarga —`<script src>`, `<link rel="modulepreload">` o `import()`, y lo que un fichero de la lista arranca al ejecutarse, como el worker de Pagefind (`arranca`)— está en `GUIONES_EXTERNOS` de `src/lib/guiones.ts`, con su tope en `umbrales.ts` (Historia 23.1).

## Known pitfalls

- Al añadir una página a `src/pages/`, declárala en `src/lib/superficies.ts`: es el único sitio donde se dice si una superficie es publicable, y de ahí salen el sitemap, el `noindex`, el índice de Pagefind, el barrido de accesibilidad y, desde la 23.1, la medición: si la página carga el fichero (`cargaLaMedicion`) y qué vista emite —una superficie `producto` declara su `vista`, y una prueba de `tests/unit/superficies.test.ts` falla si la omite—. Sin declaración el build se para. Antes eran tres sitios y había que acordarse de los tres; `/404` y `/buscar` acabaron `noindex` para el buscador de fuera y visibles para el de dentro (Historia 12.1). Desde la 22.4 la Página de Obra depende además de la **lista de rutas indexables**, que `superficies.ts` recibe por `declararRutasIndexables` y que se declara en **dos instancias** del módulo —`Armazon.astro` en las páginas e `integraciones/indexables.ts` en la configuración—; sin ella `caracterDe` lanza ante una Obra. Desde la 35.3 la Página de Personaje es la segunda superficie `indexablePorContenido` y va en la misma lista (`personajesIndexables` de `src/lib/publicado.ts`, en las dos instancias); sin ella `caracterDe` lanza también ante un Personaje. Un guion o una prueba que pregunte por una ruta de Obra o de Personaje la declara antes (y la olvida después).
- Una página nueva cuyo contenido dependa de la jornada —la Cita del Día, `FECHA_JORNADA`, `corpus/portada.json`— va también en `FICHEROS_QUE_ROTAN_CON_LA_JORNADA` de `tools/lib/peso.ts`, con su ruta exacta en `dist/`: si no, el paso del peso la juzga con el resto y su veredicto pasa a depender del día (AD-12). Una prueba de `tests/unit/peso.test.ts` sigue las importaciones de las páginas, las integraciones y la configuración y lo exige; no sabe seguir un alias de importación ni un `import.meta.glob`, y por eso los rechaza.
- El tipo de un resultado de la búsqueda propia viaja como `data-pagefind-filter="tipo:…"`, y solo lo escribe `Armazon.astro` (en `<main>`, desde su prop `tipo`): ningún `data-pagefind-meta` lleva el tipo, porque desde Pagefind 1.5 la metadata se busca y «obra» devolvía toda Obra aunque no lo dijera (Historia 26.2). Todo `data-pagefind-meta` salvo `title` declara su peso en `OPCIONES_DE_PAGEFIND` de `src/lib/tipoDeResultado.ts`, el único sitio donde la búsqueda configura Pagefind, y una prueba de `dist/` de `tests/unit/publicable-y-alcanzable.test.ts` lo exige. Ojo: un peso 0 quita la puntuación, **no la coincidencia** —el metadato se sigue buscando—, así que un valor que no deba casar como texto va en un filtro o bajo `data-pagefind-ignore`, nunca en un metadato; `autor` pesa 0 y no estorba solo porque su texto ya está en el cuerpo indexado. `/buscar/` llama `options()` antes de cada `search()` y dentro del mismo `try`: un Pagefind de mentira que sustituya `pagefind.js` en una prueba exporta `options`, o toda búsqueda cae al reintento. **La portada responde solo por su título** (Historia 28.1): todo lo que pinta en `main` va bajo `data-pagefind-ignore="all"`, y como Pagefind descarta entero un `data-pagefind-body` sin ninguna palabra indexable, el título lo pone `Armazon.astro` —y nadie más— en un `<span hidden data-pagefind-meta="title:…">` con el nombre del sitio como texto, al final de `main`. Quitarlo, sacarlo de `main` o meter texto de la portada fuera del ignorado saca la portada del índice o la hace responder por lo que no es suyo; lo vigila el índice generado en `tests/unit/busqueda-con-filtros.test.ts`. La línea de cifras de la portada la redacta solo `lineaDeCifras` de `src/lib/publicado.ts`.
- Todo `<script>` procesado de un componente sale como fichero de `/_astro/` y nunca en línea (`assetsInlineLimit` en `astro.config.mjs`, Historia 26.6): uno nuevo entra en `GUIONES_EXTERNOS` de `src/lib/guiones.ts` con su tope, o `medicion.test.ts` lo rechaza por no estar en la lista. Lo que importe del cliente viaja con él: `src/lib/umbrales.ts` lo importa el filtro de los Directorios, así que una constante calculada en lo alto de ese módulo lleva `/* @__PURE__ */` o engorda el guion (sin la marca en `CORTES_DE_SERIE` y `CORTES_DE_SM8`, el fichero arrastraba la lista de cortes entera: unos 540 bytes más).
- NFR-5 tiene puerta en el build (Historia 26.8): `integraciones/alcance.ts` lee en `astro:build:done` el grafo de enlaces del `dist/` real y **rompe** si una superficie de `rutasPublicadas` —también la Obra que no se indexa— queda a más de `MAX_SALTOS_DESDE_LA_PORTADA` saltos de `/`, nombrando la Cita y el Tema que cayó bajo `MIN_CITAS_POR_TEMA` con su recuento, o si `dist/` no contiene el grafo del modelo (`grafoDelModelo` de `src/lib/publicado.ts`: las enumeraciones que pintan las páginas, sin portada→Autores destacados ni Cita→Cita), nombrando cada arista `origen → destino`. El tope no se relaja nunca; si rompe con el Corpus real, el contenido lo decide Héctor. Lo que rota con la jornada no cuenta para ningún grafo: la marca `data-jornada` la emite **solo** `src/components/LoQueRota.astro` (Historia 28.3), que usan la Cita del Día de la portada y del 404 (`CitaDelDia.astro`) y las Obras de la portada, y tampoco cuentan `<template>` ni `<noscript>`; ningún otro fichero de `src/` ni de `public/` puede nombrarla (el lote usa `data-dia-del-lote`). Las Obras de la portada salen de `obrasDelDia` (`src/lib/citaDelDia.ts`) sobre las indexables, y `integraciones/indexables.ts` rompe si alguna de **todo** ese conjunto no tiene página en `dist/` o la tiene con `noindex` (AD-17). Las órdenes que retiran —`documentar --retirar`, `coleccion quitar`/`despublicar`, `tema quitar`— comparan el modelo antes y después y se niegan con 1, sin escribir, si dejarían una Cita fuera (lo que ya estaba fuera no las bloquea; el build avisa de ello sin romper —«NFR-5 en el modelo»—: son las Citas que solo acercan los Autores destacados de la portada, que el modelo no lleva porque cambian con los recuentos —una orden que retira no se apoya en ellos—, Historia 28.4). Para eso leen el Corpus entero, documentos de `corpus/fuentes/` incluidos (~2,5 s), y un fichero ilegible en cualquier parte las niega también con 1: de lo que no se puede leer no se puede afirmar que no deje a nadie fuera; `revisar --aprobar` y `tools/alta.ts` (también en seco, que sale con 1) no publican una Cita sin ningún Tema publicado contando la pasada (tampoco `tools/sembrar.ts`, que sale con 1 igual que el alta), y si una Ficha de Obra que choca al escribir deja suelta una ya publicada, lo dicen (`publicadasSinTema`) y salen con 1. Las pruebas que aprueban o dan de alta siembran un Tema con página con `tests/unit/ayuda/relleno.ts`.
- No traigas `@cloudflare/workers-types`: sus globales redefinen `Buffer` y descompilan las pruebas que leen cabeceras PNG. Declara en `medicion/worker.ts` solo la superficie de D1 que uses.
- Un enlace interno nuevo dentro de `<main>` de una página que carga el fichero de medición necesita zona o exención: un contenedor con `data-zona` (o un componente de enlace con su prop `zona`) o con `data-sin-zona`, en él o en un antepasado. Cargan el fichero todas las superficies salvo `/kit` y `/lote`, con lectura o sin ella: también las páginas 2+, `/buscar/` y el 404. Sin zona, la escucha no lo mide y la prueba de `dist/` de `tests/unit/medicion.test.ts` («todo enlace interno de `main` tiene zona o exención») falla nombrando la ruta y el enlace.
  - La zona del sitio la fija la tabla `COLOCACION` de esa prueba: un enlace nuevo con una de las once zonas de la Épica 23 **suma su fila**, porque la prueba solo exige una zona válida, y una válida en el sitio equivocado pasaría.
  - Las zonas del vocabulario que la Épica 23 no coloca son de las Épicas 24, 26 y 28, y entran con su épica sin tocar la prueba: exige que estén las once, no que sean las únicas, y la tabla no compara las demás.
  - Una zona o una exención **nueva** —fuera del vocabulario o de `EXENCIONES_DE_ZONA`— no se inventa: la decide Héctor (UX-DR111).
- Tocar `src/lib/vocabulario.ts` —un evento, un campo, un valor, un tramo— mueve la huella del vocabulario desplegado: `tests/unit/huella.test.ts` falla en `npm test` hasta que Héctor repita `npm run medicion -- desplegar` (la 23.3) desde la rama y commitee `medicion/huella-del-vocabulario.json`. Es a propósito; no se arregla escribiendo la huella a mano. Una columna nueva, además, es una migración nueva en `medicion/migrations/` —nunca se edita una aplicada— y el guion solo emite lo que `PENDIENTES` de `tests/unit/vocabulario.test.ts` ya no retiene.

<!-- /bmad:context -->

## Una sesión de sembrado, de principio a fin

El objetivo de cada sesión no se elige: sale del hueco del Corpus, con una política
determinista (Historia 11.3). La sesión empieza y termina con la misma orden:

```
npm run objetivo            # qué hueco toca cerrar, y de dónde sale. No registra nada.
npm run sesion:registrar    # al terminar de sembrar: anota la sesión y el resultado medido.
```

Registrar **no es opcional**: de `corpus/sesiones-de-sembrado.yml` sale la cadencia de
sembrado que declara la Historia 11.4, y es la única serie medida que existe. Una sesión
sin registrar no la cuenta nadie. Si dedicas la sesión a otra cosa, anúlala con su motivo
—`npx tsx tools/objetivo.ts --anular "<motivo>" [--elegido "<objetivo>"]`—; una anulación
sigue siendo una sesión corrida y cuenta igual para la cadencia.

Entre las dos órdenes, sembrar son tres pasos y ninguno acepta metadato tecleado:

```
# 1 — el documento, versionado
npx tsx tools/recuperar.ts "<url de la Fuente>"
# 2 — las candidatas, a corpus/_revision/
npx tsx tools/extraer.ts corpus/fuentes/<documento>.txt --autor <slug>
# 3 — decidir, una por una
npx tsx tools/revisar.ts
npx tsx tools/revisar.ts --aprobar <slug> [<slug>...] --temas <tema> [<tema>...]
```

**Aprobar exige un Tema con página** (Historia 26.8, NFR-5). Una candidata solo se publica si
alguno de sus Temas —los suyos o los de `--temas`— llega a `MIN_CITAS_POR_TEMA` contando lo
publicado y lo que la misma pasada aprueba; si no, sigue en `corpus/_revision/` intacta, el parte
la nombra con sus Temas y sus recuentos, y la orden sale con 1. Lo que sale de `extraer` llega sin
Temas, así que el paso 3 casi siempre lleva `--temas`.

**`revisar` avisa de lo que casi coincide** (Historia 29.4, FR-14). Además de la repetida
(«⚠ Duplica a …»), cada candidata lleva «⚠ Contenida en / Contiene a …» frente a lo publicado y a
lo de revisión, y «⚠ Casi igual a …» frente a las publicadas de su misma Obra, y `--aprobar` repite
esos avisos en el parte de lo que publicó. Nada de eso bloquea: aprobar publica igual. La medida es
una sola, `parecidoEntre` de `tools/lib/parecido.ts` —repetidas, contenida (la corta con al menos
`MIN_CARACTERES_PARA_CONTENCION`), casi iguales (`MIN_PARECIDO_PARA_CORREGIR`, 0,85)—, la misma del
alta y de `documentar --texto`; ningún otro módulo calcula parecido ni contención. La casi igual
tiene dos límites: solo se mira frente a **publicadas** (nunca entre dos candidatas) y solo dentro
de la Obra resuelta por ficha, así que una candidata cuya Obra aún no tiene ficha no recibe ninguna.
Para eso `revisar` y el alta leen `corpus/obras/`: una ficha ilegible los para, nombrando el fichero.

**`recuperar` y `extraer` conservan el verso** (Historia 29.1, AD-29). Un documento nuevo declara
en su cabecera la forma de sus líneas, `lineas:` —una de `FORMAS_DE_LINEAS` de
`tools/lib/lineas.ts`: `verso`, `verso-espaciado`, `prosa-por-lineas`, `prosa-ajustada` o
`indeterminada`—, que manda sobre el cálculo; los versionados antes no la llevan, no se
reescriben y la forma se calcula de su cuerpo, de forma conservadora (ante la duda,
`indeterminada`). Una `lineas:` fuera del conjunto rompe el build. `extraer`, el alta, `sembrar` y
`documentar` escriben el `texto` con un único escritor, `textoConSaltos`: un salto de verso (un
U+000A, uno también entre estrofas) solo donde un documento `verso` o `verso-espaciado` de la Cita
parte línea. **Un salto nunca se teclea**: el tecleado que el documento no respalda se pierde y el
parte lo dice, y el build rompe ante un salto sin respaldo. El reparto del Corpus por forma y las
cifras de la Tarjeta del verso, sin escribir nada: `npx tsx tools/lineas.ts formas|tarjeta`.
Las candidatas que ya estaban en `corpus/_revision/` antes de la 29.1 se escribieron en una línea:
`revisar --aprobar` las publica **con sus saltos**, decididos con `saltosDeLaCita` como en la regla 4
del build y escritos solo en la línea `texto:`, y el parte lo dice («↵ … se publicó con los saltos de
verso de …»). Si esa línea no es la que escribe `aYaml`, no la publica y da la orden
`documentar --restituir-saltos <slug>` (abajo); un conflicto entre dos documentos de verso se publica
como está, porque el build solo avisa.

**Un Autor dado de alta en la sesión trae una clave de orden sin revisar** (Historia 26.1).
`crear` la propone —la última palabra del `nombre`, la regla fija de `tools/lib/claves.ts`— y
no hay bandera para teclearla; el build rompe ante un Autor publicado sin clave, nombrando su
fichero y `npx tsx tools/autor.ts proponer-claves`. Antes de registrar, **Héctor** confirma o
corrige las de los Autores nuevos —sobre todo las que el parte marca por tener tres palabras o
más—, y es el único que lo hace: ningún agente corre `npx tsx tools/autor.ts clave` sobre el
Corpus real ni da el paso por hecho. `clave` es la única orden que escribe `ordenRevisado`, y
revisar no bloquea nada.

```
npx tsx tools/autor.ts clave <slug>              # confirma la clave que hay
npx tsx tools/autor.ts clave <slug> "<clave>"    # la corrige
npx tsx tools/autor.ts listar                    # cada clave, si está revisada, y cuántas faltan
```

Tras cada puesta al día de una rama con la principal se vuelve a correr
`npx tsx tools/autor.ts proponer-claves`: los Autores sembrados entretanto en la principal
llegan sin clave, y el lote es idempotente —solo escribe donde falta—.

**`extraer` ya no acepta un `--autor` que el documento contradiga** (FR-23, Historia 11.1).
El documento declara quién firma en la misma declaración literal de la que salen la obra y
el año, así que la orden lo coteja contra el `nombre` de `corpus/autores/` y se niega, con
código 1, cuando no concuerdan: el mensaje pone delante las dos partes. También se niega
cuando el `--autor` no nombra a ningún Autor del Corpus —antes de leer el documento— y
cuando el documento declara un autor que la orden no sabe interpretar, que no es lo mismo
que no declarar ninguno. El hallazgo que la abrió está en
`_bmad-output/implementation-artifacts/deferred-work.md`: `--autor juan-montalvo` sobre «El
sable» —que declara «Manuel González Prada»— dio 32 candidatas atribuidas al Autor
equivocado, y el cotejo de la 11.2 las habría dado por buenas, porque el texto **está** en
ese documento.

Lo que esa puerta **no** cierra, y conviene no confiarle: no dice que la Cita sea del
Autor, dice que el documento y el Corpus llaman igual a quien firma el documento. Una copla
ajena citada dentro de la obra —el caso de Palma en «Predestinación»— sigue pasando. **Las
citas que la Fuente trae dentro no se publican**, y eso lo mira quien revisa. Tampoco
distingue a un Autor del homónimo que el Corpus no desambigua —«Séneca» concuerda con
«Séneca el Viejo»—; eso se cierra declarando el nombre completo en `corpus/autores/`.
Cuando el documento no declara autor —o firma «Anónimo», que es lo mismo—, el informe de
`extraer` lo dice —«Autor sin cotejar»— para que se vea que la puerta no actuó.

**Lo que se rechaza o se retira no vuelve como atribuida** (Historia 35.7, AD-32).
`corpus/formas-vedadas.yml` **solo añade** `{forma, slug?, motivo, fecha}` —la forma canónica de
`normalizar`, con `motivo` de `cotejo-fallido | sin-procedencia | retirada | cambio-de-clase`—, y lo
escriben solas las órdenes: `revisar --rechazar` anota cada candidata de siempre antes de borrarla
(`sin-procedencia` si no trae Procedencia, `cotejo-fallido` si no), la aprobación anota la de siempre
que deja en revisión por el cotejo (sin Fuente) o por la Procedencia —sin repetir una entrada igual—,
y `documentar --retirar` y la retirada por petición de `npm run peticion` (Historia 35.8, siempre
`retirada`) anotan lo que retiran. El alta, la aprobación y `npm run atribuida` se niegan
ante una atribuida cuyo texto o Variante coincide (`parecidoEntre`) con una forma de ahí, nombrando
la entrada, y el build rompe por lo mismo (lo lee solo para romper). Una entrada `cambio-de-clase`
no veda nada, ni una con `slug` a la Cita de ese slug. No se edita a mano ni se siembra con las
candidatas de `corpus/_revision/`; con el registro ilegible, rechazar, aprobar y retirar se niegan
sin escribir. Que solo añada lo comprueba `npm test` contra el primer padre, como el de clases, y
un commit que solo lo toca no fecha ni avisa.

**Lo que cuenta solo la clase de siempre** (Historia 35.7, AD-11): la línea de cifras de la portada
(k, y «cada una» solo sin atribuidas), los destacados y el suelo, el hueco y el margen de
`npm run huecos`/`objetivo`, el cruce por época (un Autor `vivo` no siembra ninguna), la aptitud de
portada y sus fijaciones, la Pieza (pregunta 27) y la procedencia completa de `tools/auditoria.ts` y
de la sesión registrada (SM-C1), y la deuda de cotejo de la auditoría. La auditoría da aparte las
atribuidas publicadas y las bajas por cambio de clase; con `formas-vedadas.yml` ilegible escribe el
informe sin esa cifra —nunca un cero— y sale con 1. El `citasPublicadas` de la sesión registrada
sigue contando las dos clases, para que la serie mida lo mismo. `MIN_CITAS_POR_TEMA` sigue contando
las dos.

**Las biografías no son obras, y no se siembran.** La semblanza de un Autor sale de una Fuente
**mutable** —Wikipedia en español—, que solo entra por revisión: la misma orden, con el enlace
permanente de una revisión (`oldid=N`), y sin él se niega con código 1 sin pedir nada:

```
npx tsx tools/recuperar.ts "https://es.wikipedia.org/w/index.php?title=<Artículo>&oldid=<N>"
```

El título del artículo y la fecha de la revisión no salen de la URL tecleada: los **declara la
Fuente** (su API, por `revids=N`), y si la URL trae otro título la orden se niega nombrando los
dos. Descarga solo el wikitexto de esa revisión —nunca la página renderizada ni la dirección
viva— y lo versiona en `corpus/biografias/{fuente}--{titulo}--r{N}.txt`, con la revisión en el
nombre y en la cabecera, y la licencia **de esa revisión** (CC BY-SA 3.0 antes del 2023-06-29,
4.0 desde entonces): otra revisión es otro documento y no reemplaza al anterior. **El cotejo de
Citas no lee `corpus/biografias/`**, así que de una biografía no sale ninguna candidata ni se
documenta ninguna Cita, y una Cita cuya Fuente es mutable rompe el build.

El Autor declara su biografía con una orden, **nunca tecleando el campo**: lee la revisión de
la cabecera, comprueba que el documento es la biografía de una Fuente mutable y escribe
`biografia: { documento, revision }` en la ficha. El build rompe si el documento falta, no se
deja leer, no es de una Fuente mutable o no es esa revisión.

```
npx tsx tools/autor.ts biografia <slug-de-autor> <documento de corpus/biografias/>
```

**Con biografía, la `semblanza` de la ficha se coteja literal contra el cuerpo de esa revisión**
—misma comparación que las Citas, al menos 8 palabras y sin marcado de wikitexto; si no, el
build rompe nombrando el fichero de Autor—, y se publica solo en la página 1 de `/autor/{slug}/`,
fuera de Pagefind y con su atribución visible («Semblanza tomada de «Título» en Wikipedia en
español, revisión N · licencia», enlazada al permanente y a la escritura de la licencia).
La ficha —años, semblanza, atribución y Lista de Obras— va solo en la página 1; las 2+ llevan
el nombre y el listado. Meta y JSON-LD dicen hechos del Corpus; qué superficie la porta lo decide
`src/lib/atribucion.ts`. La Tarjeta de Autor, de todos, lleva solo nombre, años y Citas documentadas.

## La Cita atribuida

El Corpus conoce dos clases de Cita (Historia 35.1, AD-32). La **de siempre** —dominio público,
cotejada— **no lleva** el campo `clase` y declara `estadoDerechos: dominio-público`; escribir
`clase: siempre` es error del esquema. La **atribuida** —la frase de un Personaje o de un Autor con
derechos vigentes— lleva `clase: atribuida` y nunca `estadoDerechos`; `personaje` (un slug de
`corpus/personajes/`, «Los Personajes», abajo) solo lo admite ella. Toda Cita lleva Autor o Personaje,
al menos uno, y desde la Historia 35.4 se publica también la de un Personaje sin Autor. El Autor lleva su
`añoFallecimiento` **o** `vivo: true` (+`añoNacimiento` opcional), uno de los dos: sus años se
escriben «N. 1950» —«n. 1950» dentro de una frase; sin nacimiento, ninguno, ni hueco— y no hay `deathDate`.

`src/lib/clase.ts` es el **único lector** del campo (`esAtribuida`, `claseDe`) y el único que decide
los derechos (`derechosVigentes` y su complemento `esDeDominioPublico`); la cadena `'atribuida'`
solo la escriben él y `src/lib/admision.ts` (lo vigila `tests/unit/clase.test.ts`, con las demás
`clase` del código exentas por nombre y motivo). Con `PLAZO_DE_PROTECCION_AÑOS` en `undefined`, un
Autor tiene derechos si y solo si vive; con plazo, también el fallecido cuyo plazo llega a
`AÑO_DE_REFERENCIA`, y con plazo y sin año la función lanza. **Las dos constantes las fija Héctor**
(`src/lib/umbrales.ts`, en `undefined`; la propuesta del año es 2026): ningún agente les da valor, y
las pruebas que se lo dan parchean la copia.

**La clase no se teclea.** El alta y la aprobación la derivan (`claseQueCorresponde`) y la escriben
con lo demás; una `clase` en el lote manda la entrada a revisión. Mientras la puerta de la atribuida
esté cerrada («La puerta de la atribuida», abajo), lo que deriva atribuida va o se queda en
`corpus/_revision/` con el motivo que nombra las constantes sin valor: **nada se publica atribuido por
orden**. `tools/extraer.ts` deriva la clase igual: de un Autor con derechos vigentes escribe `clase`
en vez de `estadoDerechos`, y el texto en una línea.

**El registro `corpus/clases-de-cita.yml` solo añade**: una línea por Cita publicada, con su slug, su
clase y la jornada. Lo escriben el alta y la aprobación —un solo `appendFile` al final de la pasada—
y la siembra; **ningún agente lo edita a mano**, ni reescribe ni borra una entrada: cambiar de clase
es retirar la Cita y dar de alta otra con otro slug (un slug registrado con la otra clase cuenta como
ocupado en `slugLibre`). `npm test` comprueba que el fichero empieza, byte a byte, por el del primer
padre del commit (en el CI, con `fetch-depth: 0`). **Solo mira ese par**: en un empuje de varios
commits, una reescritura en uno anterior pasa si el último solo añade, y en una fusión no ve las
entradas que trae el segundo padre. Antes de empujar varios commits que tocan el registro, compruébalo
contra la principal: `git show origin/main:corpus/clases-de-cita.yml` tiene que ser prefijo exacto del
fichero de la punta. El build (`integraciones/clases.ts`) lo lee solo
para romper —una Cita publicada sin entrada, con otra clase, un slug con dos, una de siempre de un
Autor que no es de dominio público, una atribuida sin derechos—; no es familia de AD-27, no fecha ni
avisa y ningún byte de `dist/` sale de él. Un registro ilegible niega el alta y la aprobación con 1
sin escribir nada (uno vacío, de una primera escritura cortada, se lee vacío y el siguiente añadido le
pone la cabecera); si falla al anotar tras publicar, el parte da la orden y sale con 1, y si la pasada
se interrumpe a medias —al mover o escribir una Cita—, lo ya publicado se anota y el error lo nombra
(`PublicacionInterrumpida` de `tools/lib/clases.ts`) en vez de decir «no se ha escrito nada».

```
npx tsx tools/clases.ts sembrar     # anota como «siempre» las Citas publicadas que falten. Idempotente.
```

**Tras cada puesta al día de una rama con la principal se corre `npx tsx tools/clases.ts sembrar`**,
como `proponer-claves`: las Citas sembradas entretanto en la principal llegan sin anotar y el build no
las deja pasar. Se niega con 1, sin escribir, si una Cita que falta es atribuida (esa la anota su
alta); 2 con un argumento desconocido o repetido. Las pruebas de build siembran el registro del fixture
(`sembrarClases` de `tests/unit/ayuda/construir.ts`, por omisión).

**Al fundir dos ramas que anotaron, el registro choca al final del fichero**: las dos añadieron tras
la misma última línea, y git no sabe en qué orden. No se resuelve a mano entremezclando entradas: se
toma **la versión del primer padre** del commit de fusión (`git checkout --ours
corpus/clases-de-cita.yml` en un `git merge`, al poner al día una rama con la principal o al fundir en
la principal desde ella) y se corre `npx tsx tools/clases.ts sembrar`, que añade al final las que
falten. **En un `git rebase` los lados se invierten**: `--ours` es la rama sobre la que se reaplica (la
principal) y `--theirs` el commit propio, así que ahí se toma `--ours` igualmente —lo que ya está en
la principal no se toca— y se siembra. Así el fichero empieza, byte a byte, por el del primer padre,
que es lo que comprueba `npm test`. Lo que cuesta: las entradas de la otra rama vuelven con la jornada
de la siembra, no con la suya —la jornada del registro es la de la anotación, no un dato que lea nada—.
La siembra solo anota la clase de siempre: si la otra rama traía una entrada `atribuida`, se niega con
1, y esa entrada —la única excepción a «nadie lo edita a mano», porque ninguna orden puede volver a
derivarla— se copia al final tal cual, carácter a carácter, desde el lado que la trajo.

### La puerta de la atribuida (Historia 35.1b)

La atribuida no se coteja: se publica por su propia puerta, y la puerta la gobiernan **cinco
constantes que fija Héctor** y que el repositorio versiona en `undefined` —`MAX_CARACTERES_DE_ATRIBUIDA`,
`MAX_ATRIBUIDAS_POR_OBRA`, `MAX_ATRIBUIDAS_POR_DUEÑO`, `MIN_ATESTIGUACIONES_DE_ATRIBUIDA`
(`src/lib/umbrales.ts`) y `BUZON_DE_PETICIONES` (`src/lib/dominio.ts`)—. **Ningún agente les da
valor**, ni siembra atribuidas, Autores vivos, Personajes ni atestiguaciones en el Corpus real. Con
alguna sin valor la puerta está **cerrada**: el build rompe ante cada atribuida de `corpus/citas/`
nombrando su fichero y cada constante que falta, y el alta y `revisar --aprobar` la dejan en
`corpus/_revision/` con ese mismo motivo (`motivoPuertaCerrada`). Un valor que no es un entero
positivo —`0`, negativo, decimal— o un buzón en blanco cuenta como sin valor. Las pruebas la abren en
la copia (`conLaPuertaAbierta` de `tests/unit/ayuda/construir.ts`, que sustituye el valor que tengan y
lanza si no encuentra la declaración de alguna) o por parámetro (`puerta` de `darDeAltaLote` y de
`aprobar`); ninguna fija el valor del árbol.

- **El esquema** (`src/lib/admision.ts`, `reglasDeClase`) exige a la atribuida `atestiguaciones`
  —lista no vacía de `{url (http/https), consultadaEl (jornada)}`— y `origen` (`original`, `doblaje`,
  `traduccion-publicada` o, desde la 35.10, `traduccion-propia`, `ORIGENES`), su texto en una sola línea aunque traiga Fuente, y la rechaza
  con `aptaParaPortada: true` (pregunta 22). Con `MIN_ATESTIGUACIONES_DE_ATRIBUIDA` con valor, la
  atestiguan al menos tantos **dominios registrables** distintos. La de siempre con `atestiguaciones`
  u `origen` es error que nombra el fichero. Una `url` con usuario o contraseña no vale. Las órdenes
  repiten el mínimo de dominios en `fallosDeAtribuidas` con el valor de su `puerta`, para que abrirla
  por parámetro lo aplique igual que el esquema con el del árbol. Las atestiguaciones no se pintan: van
  en `CAMPOS_QUE_NO_FECHAN.cita` y no viajan a `publicado.ts` ni a `dist/`. **El `origen` y la
  `partida` tampoco, ni siquiera `traduccion-propia`** (Historia 35.11, UX v9.3, AD-27 v9.2): ninguna
  superficie dice que el texto es traducción del sitio —ni línea, ni sello, ni hueco—, los dos van en
  `CAMPOS_QUE_NO_FECHAN.cita` y un cambio solo de ellos no fecha nada. La línea de la 35.10
  (`TraduccionPropia.astro`, `lineaDeTraduccionPropia`) se retiró.
- **La traducción propia** (`origen: traduccion-propia`, FR-68 v9.2, AD-32 v9.2) lleva, obligatoria,
  `partida: {texto, lengua}` —la frase que dijo su dueño en su lengua, tal cual la traen sus
  atestiguaciones, con el mismo mínimo de dominios; `lengua` de `LENGUAS_DE_PARTIDA` (`en`, `fr`, `it`,
  `de`, `pt`, `ja`, códigos de trabajo que amplía Héctor); el texto en una línea; sin otras claves—, que
  con cualquier otro origen y en la de siempre se rechaza. El campo de la 35.10, `textoOriginal`, ya no
  existe. **La proponen y la aprueban dos agentes distintos** (`--propone`/`--aprueba` del alta y de
  `revisar --aprobar`, recortados y comparados en minúsculas; los dos en blanco, uno solo o el mismo, 1
  sin escribir nada, también en seco; dados sin ninguna traducción propia en la pasada, 1), y lo anota
  `corpus/aprobaciones-de-atribuidas.yml` (abajo). La atribuida con otro origen la aprueba una persona
  por convención, sin puerta.
- **El dominio lo cuenta solo `dominioDeAtestiguacion`** de `src/lib/atestiguaciones.ts`: eTLD+1 con
  `tldts` (7.4.19, versión exacta), solo la lista ICANN —dos `*.github.io` cuentan uno—, y no cuentan
  una dirección sin dominio registrable, los de `DOMINIOS_QUE_NO_ATESTIGUAN` (`brainyquote.com`; un
  espejo nuevo lo añade Héctor en un diff de ese fichero) ni el propio `DOMINIO`. Sin red: ninguna
  atestiguación se descarga ni se coteja. **`tldts` lo usan solo el esquema y las órdenes**, nunca un
  guion del cliente (`GUIONES_EXTERNOS` no crece).
- **Lo que relaciona ficheros** lo juzga `fallosDeAtribuidas` de `tools/lib/atribuidas.ts`, puro y con
  los valores por parámetro, sobre lo publicado más lo que la pasada publica: el texto sobre su tope
  en puntos de código, más atribuidas de las que admite una Obra cuyo dueño tiene derechos vigentes o
  un dueño (Autor o, sin él, Personaje) con derechos vigentes —cada fallo con recuento y tope—, la
  **figura pública sin Obra** —una atribuida de Autor y sin Personaje solo si ese Autor es `autor` de
  alguna Ficha de Obra activa; en el alta y en la aprobación cuentan las que crea la pasada, y también
  para el tope por Obra (`fichaPlaneada`), aun en seco; «pregunta 23»— y los
  **duplicados entre clases** con `parecidoEntre` (sus tres clases), contra lo publicado de las dos
  clases y, en las órdenes, contra `corpus/_revision/` y el lote: cualquier coincidencia la niega,
  también con `--con-duplicados`. El build (`integraciones/clases.ts`) lo repite contra `corpus/citas/`,
  nombrando el fichero de la Cita o, en el tope por Obra, el de la ficha. El dueño de una Obra es el
  de `dueñoDeFicha`: el Personaje en la ficha de un Personaje, aunque traiga `autor` informativo.
- **El cotejo salta la atribuida** (`cotejar` y `motivoParaNoPublicar` de `tools/lib/cotejo.ts`): no
  se le exige Fuente aunque la declare, no cuenta como cotejada y, en `pendientes-de-cotejo.yml`, rompe
  el build. Con Fuente la conserva y pinta su Línea de la Fuente; sin ella, nada. `aprobar` no le
  restituye saltos de verso. La atribuida necesita un Tema publicado como toda Cita.
- **No sale en portada**: `npx tsx tools/portada.ts marcar` y `npm run jornada -- fijar` se niegan
  ante una atribuida con 1, nombrando la Cita y «pregunta 22».

### La Variante de España (Historia 35.6)

Una frase con dos doblajes —Latinoamérica y España— es **una** Cita, no dos: la atribuida declara
`variante: { texto, region, origen }` (una como mucho; `region` del conjunto cerrado
`REGIONES_DE_VARIANTE` de `src/lib/variante.ts`, hoy `espana`; `origen` de `ORIGENES_DE_VARIANTE`,
todos salvo `traduccion-propia`). El esquema
(`reglasDeClase`) la prohíbe en la de siempre y le exige una línea, como al texto. **No crea slug**
—el slug y la URL salen solo del texto principal (AD-4)—, y el tope de caracteres y los duplicados
entre clases la juzgan como al texto (`fallosDeAtribuidas`, que compara las formas {texto, variante}
de la atribuida contra las de toda otra Cita; el build, el alta y la aprobación); el aviso FR-14 del
alta y de `revisar` mira también las Variantes. La Página de Cita la pinta en una línea, «En España:
«…»», tras la Línea de la Fuente y antes de Copiar (`src/components/Variante.astro`, presentación en
atributo `style` con tokens y sin bloque `<style>`; la frase la compone solo `lineaDeVariante` de
`src/lib/atribucion.ts`), dentro de `data-pagefind-body` y nunca en un metadato: la búsqueda propia la
encuentra en la misma `/cita/{slug}/`. No sale en lo copiado, compartido, la Imagen, el Fragmento, la
Tarjeta Social, la meta ni el JSON-LD. Fecha solo la Página de Cita (`CAMPOS_QUE_PINTA`).

### Cambiar una atribuida publicada (Historia 35.6, AD-35)

**Una atribuida publicada no se edita a mano**: el esquema no ve su Ficha de Obra, sus topes, los
duplicados entre clases ni su clase. Se cambia con su orden, la única:

```
npm run atribuida -- obra <slug> "<obra>"                 # le añade la Obra (y asegura su ficha)
npm run atribuida -- autor <slug> <slug-de-autor>          # le añade el Autor
npm run atribuida -- personaje <slug> <slug-de-personaje>  # le añade el Personaje
npm run atribuida -- variante <slug> "<texto>" --region espana --origen doblaje
npm run atribuida -- texto <slug> "<texto>" [--propone <agente> --aprueba <agente>]
npm run atribuida -- texto <slug> "<versión>" --origen <origen> --atestiguacion <url> [--atestiguacion <url>...]
```

`obra`, `autor` y `personaje` **solo añaden** (con el campo ya declarado, 1); la clase tiene que seguir
siendo atribuida, y si la Cita ya tenía Obra, la ficha que resuelve tiene que ser la misma: un Autor
cuya ficha reclama la misma forma mudaría la Obra, y se niega. `texto` y `variante` exigen que lo
nuevo se parezca al texto **o** a la Variante publicados por encima de `MIN_PARECIDO_PARA_CORREGIR`
(`parecidoDeTextos`); un texto igual a la Variante —o una Variante igual al texto— **intercambia** los
dos con sus dos `origen`, sin tocar la región, y lo tecleado entra con su letra (puede corregir la
puntuación de la guardada). En el intercambio por `variante`, `--region` y `--origen` son los de la
Variante **que resulta** —la región de la actual y el `origen` del texto principal actual—, y con otros
se niega. Un cambio que deja la Cita como estaba se niega con 1 («Nada que cambiar»). El esquema veda
una Variante en blanco o igual (forma canónica) a su propio texto. El slug y el nombre del fichero no cambian nunca. Lo
nuevo pasa por el esquema y por `fallosDeAtribuidas` contra lo publicado y `corpus/_revision/`. La
puerta se carga como en el alta (`opciones.puerta`, por omisión la del árbol): **cerrada, toda
invocación válida sale con 1 sin escribir**. Códigos: 2 la forma (suborden desconocida, argumentos de
menos o de más, bandera desconocida, repetida, vacía o sin valor, `variante` sin `--region` o `--origen`), 1 lo
que dice; en ningún caso se escribe nada. Se escribe la Cita y después la ficha; si la ficha falla, la
Cita vuelve a su contenido original. Vive en `tools/lib/cambioDeAtribuida.ts`; ningún agente la corre
sobre el Corpus real.

**La traducción propia tiene dos caminos por `texto`** (Historia 35.11, AD-35 v9.2), y **ninguna
orden posterior al alta la crea**: `texto --origen traduccion-propia` y `variante` con ese origen se
niegan con 1.

- **Sustituirla** por la versión en español que circula, en cuanto aparece una: `--origen` (cualquiera
  menos `traduccion-propia`) con una o más `--atestiguacion <url>`, que **reemplazan** a las de antes
  con `consultadaEl` de hoy (las de antes atestiguaban la partida). Se quita la `partida`, el slug no
  cambia y **no se mira el parecido** —es otra letra de la misma frase—, pero sí los topes, el mínimo
  de dominios y los duplicados; no se anota ninguna aprobación, y con `--propone`/`--aprueba` se niega.
  Sin `--atestiguacion`, 1; `--atestiguacion` sin `--origen`, 2.
- **Retraducirla** conservando el origen: el parecido de siempre y `--propone`/`--aprueba`, dos agentes
  distintos (sin ellos o iguales, 1). La aprobación se anota **después** de escribir la Cita; si el
  registro falla, la Cita vuelve a su contenido original y sale con 1.
- `--origen`, `--atestiguacion` o los agentes sobre una atribuida que no es traducción propia, 1.

**`documentar` no toca una atribuida**: `npm run documentar -- <slug> …` y `--retirar` se niegan con 1
nombrando `npm run atribuida`, y los modos por lote (`--restituir-traduccion`, `--restituir-saltos`) la
saltan y la cuentan en su parte («Atribuidas saltadas»).

### Corregir o retirar una Cita atribuida (Historia 35.8, FR-69, AD-35)

**La línea de retirada.** Al pie de toda Página de Cita atribuida —tras las Rutas de salida, lo
último visible; solo la sigue el bloque oculto de filtros— y de toda página de Personaje —también
las 2+, tras el listado y su paginación— va «¿Esta cita está mal atribuida o te afecta? Pide que se
corrija o se retire.» («¿Alguna cita de esta página…» en la de Personaje). La segunda frase es un
`mailto:` a `BUZON_DE_PETICIONES` con `?subject=` y el slug codificado, en la misma pestaña, y la
dirección va también como texto, entre paréntesis. La pinta solo `src/components/LineaDeRetirada.astro`,
con la redacción de `lineaDeRetirada` de `src/lib/atribucion.ts`, que **para la construcción sin
buzón** o con uno que no es una dirección de correo (`usuario@dominio`, sin espacios, `?`, `&` ni `#`). Sin guion, sin zona ni exención (no es enlace interno), bajo `data-pagefind-ignore="all"` y
con la presentación en `style` —un `<style>` de componente cambiaría el CSS de toda Página de Cita—.
Una prueba de `dist/` (`tests/unit/personaje-donde-el-autor.test.ts`) exige la línea en toda Página
de Cita atribuida y de Personaje y en ninguna otra. Desde aquí WCAG 3.2.6 es `ux`, no `no-aplica`
(`CRITERIOS_QUE_AÑADE_WCAG_22`): un segundo mecanismo de ayuda —otro correo con destinatario, un
teléfono— lo desmiente, y la prueba de señales de `tests/unit/superficies.test.ts` lo dice.

**El registro** es `corpus/peticiones-de-retirada.yml`, que **solo añade** dos clases de entrada:
`peticion` `{id, fecha, cita, solicitante, peticion, motivo?}` y `resolucion` `{peticion, fecha,
resolucion}`. Lo escribe solo su orden:

```
npm run peticion                                   # por mes, las vencidas y SM-C6. NO escribe nada.
npm run peticion -- anotar <slug> --solicitante persona-afectada|titular-de-derechos|otro \
                          --peticion corregir|retirar [--motivo "…"] [--fecha AAAA-MM-DD]
npm run peticion -- resolver <id> corregida|retirada|rechazada [--fecha AAAA-MM-DD]
npm run peticion -- auditar <AAAA-MM> [--resultado <slug>=bien|mal-atribuida|sin-fuente …]
                          [--resultado-de-traduccion <slug>=bien|mal-atribuida|sin-fuente|mal-traducida …]
```

**Ningún campo admite contacto**: el repositorio es público, y un `--motivo` con forma de correo, de
teléfono, de usuario de red social («@ana») o con la palabra «arroba» (`tieneContacto` de
`tools/lib/peticiones.ts`) se rechaza con 1; un año, unos años o una fecha no son un teléfono. La Cita
se valida contra lo publicado o contra el registro de clases —una atribuida ya retirada se resuelve;
una de siempre se rechaza con 1—, y la petición no puede ser anterior a su primera entrada
`atribuida` en el registro de clases. El `id` es correlativo; anotar dos veces lo mismo el mismo día
se admite con un aviso. El registro se juzga también entre entradas: una `resolucion` sigue a su
petición en la lista y no la antecede en fecha. Códigos: 2 por la forma (bandera desconocida o
repetida, argumentos de menos o de más, fecha o mes sin forma, motivo vacío, un valor fuera de su
conjunto); 1 por lo que dice (fecha futura o anterior a la clasificación, registro o Corpus ilegible,
id inexistente o ya resuelto, resolución anterior a su petición, una de las cuatro constantes con un
valor imposible). En ninguno se escribe nada.

**Retirar por petición** lo hacen la petición de retirar de un **titular de derechos**, en el mismo
gesto de anotarla —la resolución queda para después—, y `resolver <id> retirada` sobre cualquier otra
si la Cita sigue publicada: mueve el fichero a `corpus/_revision/` (AD-2), anota su forma en
`formas-vedadas.yml` con `retirada`, pone al día el título de su Ficha de Obra y, después, anota la
entrada; si algo falla, la Cita vuelve y la Ficha recupera el título que tenía (la forma vedada se
queda, porque su registro solo añade, y con su slug no veda a esa misma Cita). **No se niega por NFR-5**: informa de lo que quedaría fuera de
alcance con su Tema y su recuento, y eso se resuelve en el mismo commit antes de fusionar, porque el
build sigue rompiendo. `rechazada` sobre una retirada primero no la devuelve: devolverla es moverla de
vuelta a mano, con su commit. **El fichero retirado se añade a mano con `git add`** —`_revision/` no se
versiona y git es su única copia— y su texto sigue en el historial de git (pregunta 25, de Héctor).

**La consulta** lista por mes y nombra las peticiones sin resolver pasado
`PLAZO_DE_RESPUESTA_A_RETIRADA_DIAS`; sin valor, las lista sin juzgar y lo dice. Da por mes, para
SM-C6, las atribuidas publicadas al cierre —del registro de clases menos las retiradas o cambiadas de
clase que fecha `formas-vedadas.yml`, salvo que hoy se publiquen **como atribuidas**, sin leer git—,
las peticiones y las retiradas por cada cien («sin tasa» sin atribuidas, nunca 0 %) y la proporción
mal atribuida de la última auditoría del mes, con sus sin fuente. Una retirada cuenta solo si el gesto
movió la Cita —lo prueba su forma vedada `retirada` con su slug y la fecha del gesto— y una vez por
Cita. **Salta**
(`juicioDeSmC6`) en el segundo de dos meses cerrados seguidos con al menos
`MIN_ATRIBUIDAS_PARA_JUZGAR_SM_C6` atribuidas si las peticiones por cada cien suben, o si la proporción
pasa de `MAX_PROPORCION_MAL_ATRIBUIDA_SM_C6` en los dos; sin esas constantes informa y no juzga, sin
dos meses cerrados seguidos o por debajo del mínimo dice cuál de las dos, y el freno no lo propone: lo
decide Héctor.

**La auditoría** de un mes cerrado: la muestra son las `MUESTRA_DE_AUDITORIA_SM_C6` atribuidas al
cierre con menor SHA-256 de `{slug}|{mes}` (sin valor, lo dice y no elige); con un `--resultado` por
cada slug de la muestra, que decide una persona, anota en `corpus/auditorias-de-atribuidas.yml` —solo
añade— `{mes, muestra, resultados, auditadoEl}`. Un slug ajeno o una muestra incompleta, 1.

**La segunda muestra, solo de traducción propia** (Historia 35.11, SM-C6 v9.2): las
`MUESTRA_DE_AUDITORIA_SM_C6` atribuidas al cierre cuyo fichero de hoy —en `corpus/citas/` o
`corpus/_revision/`— declara `origen: traduccion-propia` (una sustituida deja de contar), con menor
SHA-256 de `traduccion|{slug}|{mes}`; sus resultados van con `--resultado-de-traduccion <slug>=…`, que
admite además `mal-traducida` (en `--resultado`, 2), y se anotan en la misma entrada como
`muestraDeTraduccion` y `resultadosDeTraduccion` (los dos o ninguno). Una Cita puede salir en las dos
muestras y se juzga en cada una por separado; un slug ajeno o un resultado que falta, 1. La consulta da
la columna de traducciones al cierre y de la proporción mal traducida, y la juzga **aparte**
(`juicioDeTraduccionSmC6`): salta en el segundo de dos meses cerrados seguidos con al menos
`MIN_ATRIBUIDAS_PARA_JUZGAR_SM_C6` traducciones propias si la proporción pasa de
`MAX_PROPORCION_MAL_TRADUCIDA_SM_C6` en los dos; sin valor, informa y lo dice.

Los dos registros se versionan con su cabecera y la lista vacía, `npm test` comprueba que solo añaden
frente a `HEAD^1`, no fechan ni avisan, y ningún módulo de `src/` los lee (AD-24). **Ningún agente
anota peticiones que no ha recibido ni auditorías que no ha hecho**, ni da valor a
`BUZON_DE_PETICIONES` ni a las cinco constantes de `umbrales.ts` (con
`MAX_PROPORCION_MAL_TRADUCIDA_SM_C6`): son de Héctor.

### Las aprobaciones de la traducción propia (Historia 35.11, AD-32 v9.2)

`corpus/aprobaciones-de-atribuidas.yml` **solo añade** `{slug, propone, aprueba, fecha}`, una línea
por aprobación (`tools/lib/aprobaciones.ts`: `registrarAprobaciones` por `appendFile`, juzgando el
añadido en memoria antes y releyendo después). Lo escriben solo el alta y `revisar --aprobar` que
publican una traducción propia y `npm run atribuida -- texto` que la retraduce, siempre **después** de
escribir la Cita y antes que `clases-de-cita.yml`; si falla, la Cita vuelve —la aprobada, a
`corpus/_revision/` con su contenido de antes; la dada de alta, movida a `corpus/_revision/`; la
retraducida, a su contenido original—, no se anota su clase, el parte lo dice y sale con 1. **Nunca se
escribe a mano.** El build (`integraciones/clases.ts`) lo lee **solo para romper**, en un solo sentido:
toda traducción propia publicada tiene una entrada suya, ninguna suya dice el mismo agente dos veces, y
alguna apareció en el registro en el mismo commit que el último cambio de `texto` de la Cita, en uno
posterior o sin commitear (si el texto está sin commitear, también la entrada); lo lee de git
(`historialDeLosFicheros`, `cambiaronLosCampos(…, ['texto'])`) solo si hay alguna traducción propia
publicada, y sin historial fiable comprueba solo la existencia y los agentes y avisa con el motivo. Una
entrada de una Cita retirada o sustituida no rompe nada. Se versiona con su cabecera y `aprobaciones:`
vacío, `npm test` comprueba que solo añade frente a `HEAD^1`, no es familia de AD-27 y ningún módulo de
`src/` lo nombra (AD-24). Son **cinco registros de actos** que solo añaden —clases, formas vedadas,
peticiones, auditorías y aprobaciones—, y **tres los lee el build** para romper: clases, formas vedadas
y aprobaciones.

## Una sesión de sembrado de la Cita atribuida

La atribuida no se siembra desde las obras ni se coteja (Historia 35.10, FR-68): se siembra desde
una **semilla de prueba** de BrainyQuote, acotada y declarada como prueba (§5 enmendado). Los
Personajes y Autores que admite van en `SEMILLA_DE_ATRIBUIDAS` de `src/lib/umbrales.ts`, cada uno
con su página de BrainyQuote (`{slug, pagina}`, `https://` de `brainyquote.com`). **La llena Héctor
en un diff; el repositorio la versiona vacía y ningún agente le da valor ni corre la siembra sobre
el Corpus real.** Con ella vacía, o ante un Personaje o Autor fuera de ella, las dos órdenes se
niegan con 1, y lo dicen: **no hay búsqueda abierta**, la siembra a escala espera a la respuesta de
la pregunta 18 y generalizar la semilla es otra decisión de Héctor.

```
npm run atribuida -- semilla <slug> [--salida semillas/<slug>.json]   # la página, una sola vez
npm run atribuida -- proponer <lote.yaml> [--corpus corpus]            # las candidatas, a _revision/
npx tsx tools/revisar.ts --aprobar <slug> [<slug>...] --temas <tema>    # aprobar: una persona
npx tsx tools/objetivo.ts --registrar --clase-de-cita atribuida         # la sesión, con su clase
```

- **`semilla`** es la única orden de la atribuida que pide algo a la red (AD-22, en la cáscara
  `tools/atribuida.ts`): la página declarada, **una vez** —si la salida ya existe no la vuelve a pedir
  y sale con 1—, sin seguir redirecciones, y escribe en `semillas/` (ignorado por git; nunca dentro de
  `corpus/`) la lista **en inglés** de frases y quién las dice. Nada de eso se publica ni atestigua:
  `brainyquote.com` está en `DOMINIOS_QUE_NO_ATESTIGUAN`. El lector de la página (`frasesDeLaPagina`
  de `tools/lib/siembraAtribuida.ts`, anclas `title="view quote"` y `title="view author"`) es un
  supuesto sin contrastar con la página real: si no reconoce ninguna frase, sale con 1 sin escribir.
- **El texto en español sale de una versión que ya circula** —un doblaje o una traducción
  publicada—, con su `origen` (`original`, `doblaje`, `traduccion-publicada`), y **solo como último
  recurso, si no circula ninguna, de la traducción del sitio** (FR-68 v9.2, Historia 35.11): quien
  compone el lote traduce la frase lo más fiel posible y la marca `origen: traduccion-propia`, con su
  `partida: {texto, lengua}` —la frase que dijo su dueño, tal cual la traen sus atestiguaciones—.
  **La página no lo dice** (UX v9.3): ni línea, ni sello, ni hueco. **La proponen y la aprueban dos
  agentes distintos**: `revisar --aprobar … --propone <agente> --aprueba <agente>` (o el alta con las
  mismas banderas), y la aprobación queda en `corpus/aprobaciones-de-atribuidas.yml`. En cuanto
  circule una versión en español, la sustituye una persona con
  `npm run atribuida -- texto <slug> "<versión>" --origen … --atestiguacion …`, sin cambiar el slug. La
  `partida` no se pinta ni fecha, con cualquier otro origen se rechaza, y la traducción propia **no declara Variante** (el esquema
  rechaza el par, también en `npm run atribuida -- variante`): una Variante es una versión que circula,
  y con ella el texto sería esa versión. La Variante tampoco admite ese
  origen (`ORIGENES_DE_VARIANTE`): es la letra que circula en otra región. La clase de siempre **nunca
  se traduce** (§4.11). Una candidata sin `texto` sigue rechazada: el español lo escribe alguien. La
  atribuida con cualquier otro origen **la aprueba una persona** (por convención, sin puerta). El lote es una lista YAML de candidatas con
  `texto`, `personaje` y/o `autor` (slugs que ya existen: se dan de alta con sus órdenes, nunca
  tecleando el campo), `obra`, `año` o `referencia` (la Procedencia que el esquema exige), `origen`,
  `atestiguaciones` (`{url, consultadaEl}`), `partida` con la traducción propia, y si acaso
  `variante` y `temas`. Sin `clase`: se deriva.
- **`proponer` es la puerta de calidad, y nunca publica.** Juzga cada candidata con el esquema de la
  35.1b y la Variante de la 35.6 (`citaAdmisible`), cuenta sus dominios con `dominiosQueAtestiguan`
  —sin BrainyQuote, sus espejos ni el propio dominio; ninguno que cuente la rechaza siempre—, resuelve
  la Obra con `resolverFichaDeObra` en solo lectura y rechaza la que choca (`fallosDeDuplicados`, la
  misma `parecidoEntre`) con una publicada de cualquiera de las dos clases, una candidata de
  `corpus/_revision/`, una anterior del mismo lote o `corpus/formas-vedadas.yml`; también la que llega
  sin `texto`, sin Personaje ni Autor, con uno que no existe o fuera de la semilla, o que sería de la
  clase de siempre. Cada rechazo sale nombrado con su motivo. Las que pasan van a `corpus/_revision/`
  —nunca a `corpus/citas/`, ni crean ficha de Obra ni anotan registro alguno—: **aprobarlas es siempre
  de una persona** —y la traducción propia, de dos agentes distintos—, con `revisar --aprobar`, y con
  la puerta cerrada siguen en revisión. Sin valor de
  `MIN_ATESTIGUACIONES_DE_ATRIBUIDA` informa los dominios de cada una sin juzgar el mínimo y lo dice
  nombrando la constante. Códigos: 2 la forma (sin lote, ilegible o que no es una lista); 1 lo que dice
  (con algún rechazo, o un registro ilegible); con el lote rechazado entero no escribe nada.
- **La sesión se registra con su clase**: `--clase-de-cita atribuida` anota en
  `corpus/sesiones-de-sembrado.yml` `claseDeCita: atribuida` y el resultado medido —`citasPublicadas`
  (las dos clases, como siempre) y `atribuidasPublicadas`—, sin `clase`, `propuesto` ni `hueco`: la
  política del objetivo es de la clase de siempre y no la propone. Las entradas sin el campo se leen
  como de la clase de siempre (`claseDeCitaDeLaSesion` de `tools/lib/corpus.ts`). Otro valor, la bandera
  sin `--registrar` o con `--anular`, 2; un reintento del mismo día con el mismo resultado, 1.
- Las pruebas (`tests/unit/siembra-atribuida.test.ts`) usan el doble de red y llenan la lista solo en
  una copia del proyecto; ninguna pide nada a la red ni escribe en el Corpus real.

## Los Personajes

Un Personaje (Batman) dice Citas atribuidas sin ser un Autor (Historia 35.2, AD-1, AD-33). Vive en
`corpus/personajes/{slug}.yml` con `nombre` y `universo`, obligatorios; su clave de orden
(`ordenAlfabetico`, `ordenRevisado`, con los validadores del Autor) y su semblanza: la de AD-26
—`semblanza` y `biografia` juntas, cotejada literal contra esa revisión como la del Autor
(`integraciones/cotejo.ts`)— **o** `semblanzaPropia: { texto, responde }`, nunca las dos. **No lleva
años ni `vivo`**: el esquema (`personajeAdmisible`, estricto) los rechaza con su mensaje, porque sus
derechos están siempre vigentes. `corpus/personajes/` se versiona vacío con su `.gitkeep`: **ningún
agente siembra Personajes, claves ni semblanzas** en el Corpus real; mientras esté vacío, el cargador
avisa de que no encuentra ficheros, como hacían las Colecciones, y no es ningún fallo.

**Un solo espacio de slugs con los Autores**, activos y retirados: el prefijo de una Cita y de su
ficha es el de su **dueño** —su Autor o, sin él, su Personaje (`slugDeCita`, `nombreDeFicheroDeCita`)—
y `dueñoPorPrefijo` lo busca en la unión. `tools/personaje.ts crear` se niega ante un slug ocupado y
`tools/autor.ts crear` ante el de un Personaje; el build (`integraciones/personajes.ts`) rompe con un
Personaje que tiene el slug de un Autor, nombrando los dos ficheros, y con una Cita cuyo `personaje`
no está en `corpus/personajes/`. La clave del Personaje **publicado** —alguna Cita lo declara
(`personajesPublicados`)— la exige `integraciones/claves.ts`, con la orden del Personaje en el fallo.

```
npx tsx tools/personaje.ts crear "<nombre>" --universo "<universo>"   # propone la clave; no la teclea nadie
npx tsx tools/personaje.ts listar
npx tsx tools/personaje.ts proponer-claves
npx tsx tools/personaje.ts clave <slug> ["<clave>"]                   # la única que escribe ordenRevisado
npx tsx tools/personaje.ts semblanza <slug> "<texto>" --responde "<quién>"
npx tsx tools/personaje.ts biografia <slug> <documento> [--semblanza "<texto>"]
```

Códigos: 2 la forma de la invocación, 1 lo que dice; en ninguno se escribe nada. `biografia` lee la
revisión del documento (`biografiaDeclarable`, el núcleo que comparte con `tools/autor.ts`) y pide la
semblanza si el Personaje no la tiene, porque van juntas. **`clave`, `semblanza` y `biografia` sobre el
Corpus real son de Héctor, nunca de un agente**, como `tools/autor.ts clave`. Las claves de Personaje
se proponen con el mismo núcleo que las del Autor (`proponerClavesDe`, `fijarClaveDe` de
`tools/lib/gestion.ts`).

El alta acepta una entrada con `personaje` y sin `autor`: su dueño es el Personaje, que tiene que
existir —si no, la entrada no tiene dueño y no se escribe en ningún sitio—, y con la puerta de la
atribuida cerrada (35.1b) va a `corpus/_revision/{personaje}--…md`, sin `autor` y con `clase:
atribuida`. Desde la 35.4 la Cita publicada sin Autor y la Obra de Personaje con Citas publicadas se
construyen («El Personaje va donde va el Autor», abajo).

**La Página de Personaje** (Historia 35.3, UX-DR134) vive en `/personaje/{slug}/` (`rutaDePersonaje`,
`PAGINA_DE_PERSONAJE` en `src/lib/superficies.ts`) y calca la de Autor: en la página 1, el `h1` con el
nombre en la serif, «personaje de {universo}» donde el Autor lleva sus años, la semblanza —de su
biografía con `AtribucionDeSemblanza`, o la propia con «Semblanza de {responde}.»— **siempre** bajo
`data-pagefind-ignore` (`semblanzaEn` la deja solo en `ficha-de-personaje`), la Lista de Obras
(«Obras en este Corpus», `obrasDelPersonaje`), el rótulo «Citas» y el listado (`citasDePersonaje`, el
orden de `citasDeAutor`); las 2+, el `h1` y el listado, `noindex` por forma. Pestaña «Frases de
{nombre}» (`tituloDePersonaje`) y meta «{n} frases de {nombre}, personaje de {universo}.»
(`descripcionDePersonaje`); JSON-LD `CollectionPage` sin `Person`; desde la 35.5, «Buscar en
{Personaje}» en la página 1, bajo «Citas» y encima del listado (`BuscarEn` con `personaje`); y sin
ningún Modelo (`SUPERFICIES_SIN_INGRESO`). «personaje de {universo}» tiene un dueño,
`universoDePersonaje` de `src/lib/atribucion.ts`, que usan la ficha, la meta y la Tarjeta Social. Se
publica la de todo Personaje que una Cita publicada declara, y **existir no es indexarse** (Historia
35.3b): la página 1 es `indexablePorContenido`, con la lista de `personajesIndexables` —los
Personajes con al menos `MIN_CITAS_POR_PERSONAJE` (2, `src/lib/umbrales.ts`) Citas que los declaran;
el umbral se aplica ahí y solo ahí, y de ahí lo heredan las dos instancias de `superficies.ts`, el
sitemap, Pagefind, la vista, el rastreo y el aviso—. Bajo el umbral es la misma página, sin marca ni
aviso, con `noindex, follow`, fuera del sitemap y de Pagefind y sin vista de superficie
(`causaDelServicio` = `contenido`); nunca se declara en la ficha. **Toda** página de Personaje —la 1 y
las 2+, se indexe o no— declara su Tarjeta Social, `/tarjeta/personaje/{slug}.png`
(`src/pages/tarjeta/personaje/[slug].png.ts`): la plantilla de listado del Autor con el nombre en la
serif y «personaje de {universo}» como único hecho (`datosDeTarjetaDePersonaje` de
`src/lib/tarjeta.ts`), sin semblanza ni recuento. La
Atribución de una Cita con `personaje` nombra al Personaje y enlaza a su página (zona `atribucion`);
sin él, el marcado es el de siempre. El grafo de NFR-5 (`grafoDelModelo`) gana su listado, su página 1
→ sus Obras y cada Cita → su Personaje, y la búsqueda propia el tipo `personaje` («Personaje» en
`ETIQUETAS_DE_RESULTADO`). Para AD-27 `personaje` es familia de fichero y de ruta: su página la
componen su fichero (`nombre`, `universo`, la semblanza y la biografía), sus Citas y los títulos de
sus Obras, y su `nombre` compone además la Página de Cita, los listados y la Obra de la que es dueño, y
su clave los Directorios.

**El Personaje va donde va el Autor** (Historia 35.4, AD-33, UX-DR135–137). El nombre lo compone una
sola función, `firmaDeCita` de `src/lib/atribucion.ts`, en orden fijo Personaje, Obra, Autor: el de la
primera línea (el Personaje si lo hay; si no, el Autor) y, detrás, el título de la Obra resuelta, «de
{Autor}» **solo** con Personaje y Autor, y el año de la Procedencia de esa Cita. La usan lo copiado
(«— Batman, {título}, de Séneca, 2000.», y por él lo compartido y el `data-texto-plano`), la procedencia
de la Imagen y de la Tarjeta Social de Cita (`procedenciaCompuesta`), el Fragmento («— Batman,
<cite>{título}</cite>, de Séneca.», sin año), `nombreEnAtribucion` y la línea de Obra de la Atribución
(`lineaDeProcedencia`): «{título}, de <a>{Autor}</a>, {año}.» con el Autor `enlace-en-tinta` a su
página, y sin Obra «de <a>{Autor}</a>, {año}.», sin «Sin obra documentada»; los dos párrafos con zona
`atribucion`, y el `cite` del `blockquote` apunta a quien nombra la primera línea. Sin Personaje, todo
sale byte a byte como antes. El título de pestaña y la meta de la Página de Cita llevan el Autor si lo
hay; si no, el Personaje. El JSON-LD de Cita conserva `creator` para el Autor, solo si lo hay (el
`author` de la espina está diferido a Héctor), y añade `spokenByCharacter` (`Person` con `name` y
`url`, sin fechas); su `isPartOf` es `CreativeWork` si la Obra es de un Personaje. La Tarjeta de Cita
`autor-y-obra` (Tema, Colección) recibe además `personaje` —obligatorio en la llamada, el que declara
la Cita— y lo pinta en el sitio del Autor, sin el Autor; la construcción se para si no casa. Una Cita
sin Autor no cuenta para ningún Autor (meta, huecos, salud, la Cita del Día, la sindicación, la Pieza),
no lleva filtro `autor` de Pagefind (`FiltrosDeLaCita`); `clavesDeOrden` agrupa por dueño (`dueñoDeCita`, o el de su Obra) sobre
Autores y Personajes. La Página de Obra de un Personaje (1 y 2+) dice «de <a href=/personaje/…>{Personaje}</a>
· {año}» con zona `atribucion` y el mismo `data-pagefind-meta="autor"`, lleva su nombre en el título y
la meta, un JSON-LD `about` `CreativeWork` con `character` y sin `author`, y su Tarjeta Social «{n}
citas de {Personaje}, {año}»; desde la 35.5 lleva «Buscar en esta obra» con `personaje` y `obra`.

**Los Personajes en los Directorios y en la búsqueda** (Historia 35.5, AD-33, UX-DR140–142). Los dos
Directorios devuelven aparte su sección «Personajes» (`personajes` de `directorioDeAutores` y
`directorioDeObras`, `src/lib/directorios.ts`), que la página pinta **tras la A–Z, dentro del mismo
`.listado`** y marcada con `data-personajes`, para que el filtro la alcance. En `/autores/`: el `h2`
«Personajes» (`#personajes`, destino del salto `data-salto` que va bajo el `h1`), sus letras
(`nav#letras-de-personajes`, anclas `personajes-letra-…` de `anclaDeLetra` con
`PREFIJO_DE_LAS_ANCLAS_DE_PERSONAJES`), un `h3` por letra (`GrupoDeLetra` con `nivel` y `volver`) y la
misma `FilaDeAutor` con «personaje de {universo}» donde van los años (`hechosDeFilaDePersonaje`). En
`/obras/`, la sección es un `section.grupo` con un bloque por Personaje: las Obras que no caen bajo
ningún Autor, bajo su Personaje dueño; la de un Personaje dicha con un Autor va solo bajo el Autor, y
`directorioDeObras` **lanza** si una Obra publicada no cae en ninguna sección. El orden y las
iniciales salen de `agruparPorClave` (que lanza nombrando «el Personaje» y `tools/personaje.ts
proponer-claves`). Las cifras —`autores`, `citas`, `obras`, y con ellas la meta y la Tarjeta Social—
son de la A–Z: un Personaje no se cuenta nunca como Autor. Sin Personajes no hay sección, salto ni
hueco. El filtro de los Directorios casa también con los Personajes, oculta la sección entera cuando
no le queda nada, aparta con texto las letras de los dos bloques y el salto, y en `/autores/` cuenta
aparte: «{a} autores y {p} personajes.», «1 personaje.», y a cero «Ningún autor ni personaje tiene
«x» en el nombre.» (`fraseDelFiltro` con `personajes`; letras [ASSUMPTION] que fija Héctor). El grafo
de NFR-5 gana `/autores/` → todo Personaje publicado y `/obras/` → toda Obra publicada.

En `/buscar/`, el estado gana **`personaje=`** —`?q=&autor=&personaje=&obra=&tema=`, el dueño delante
de su `obra` (`PARAMETROS_DE_LA_BUSQUEDA`)—, y el selector de Autor un `optgroup` «Personajes» tras los
Autores: el valor de cada opción es el slug, y el grupo de la opción elegida dice si es Autor o
Personaje. Pagefind filtra por `personaje:` (`FILTROS_DE_CITA`, escrito por `FiltrosDeLaCita` desde
`filtrosDeLaBusqueda`; con Autor, la Cita lleva los dos), y el metadato `autor` de la Cita lleva el
nombre del Personaje si lo declara —sin metadato nuevo—. El mapa de rótulos (`/buscar/obras.json`)
nombra al dueño por la sintaxis de su clave: el slug a secas es un Autor, `personaje:{slug}`
(`PREFIJO_DE_PERSONAJE`, `claveDelDueño` de `src/lib/busqueda.ts`) un Personaje, cada lista es la
Lista de Obras de su dueño, y un par lleva un tercer elemento con la clave del dueño de la ficha solo
cuando no es el de la lista; sin Personajes, el mapa sale idéntico. La resolución (`resolverEstado`)
descarta el `personaje` que no es opción y el que llega junto a un `autor`; una `obra` sola toma el
dueño de su ficha (`dueñoDeLaObra`), y una que no está en la lista del dueño elegido (`ofreceLaObra`)
se descarta. Para la medición, el Personaje cuenta como `autor` (`combinacionDeFiltros`) y su clave de
estado lleva `personaje:{slug}` en el hueco del Autor: el vocabulario no cambia.

## Leer el estado de indexación

El sitio cumple desde hace tiempo la exigencia de *ser* indexable y aun así el buscador ha
indexado 8 URL de 1.715. *Estar* indexado es decisión suya, y la única forma de saber si algo
lo mueve es comparar el reparto **por familia** a lo largo del tiempo:

```
npm run indexacion              # consulta, agrega por familia e informa. NO escribe nada.
npm run indexacion:registrar    # además anota la entrada de hoy en la serie.
```

La serie vive en `corpus/serie-de-indexacion.yml` y **es idempotente por fecha**: una segunda
lectura de la misma jornada *reemplaza* a la primera. Es la diferencia con
`sesiones-de-sembrado.yml`, que solo añade porque mide hechos acumulables; esto mide un estado.
Por eso consultar no registra: una consulta de tanteo anotada se llevaría por delante la
lectura buena del día.

**Una familia que no se pudo leer se omite y jamás se escribe como cero.** Sale nombrada en
`sinLeer` con su motivo. El cero real es casi el estado de partida, así que un cero fabricado
sería indistinguible de él — y la cifra que se compara con la meta de indexación es la de la
familia **Cita**, nunca el agregado del sitio.

Necesita `SEARCH_CONSOLE_CREDENCIALES` —la clave JSON de una cuenta de servicio, o la ruta del
fichero que la contiene— y que esa cuenta esté dada de alta **como propietaria** de la
propiedad en Search Console; un permiso de menos devuelve 403 en cada URL. El paso manual, con
sus trampas, está en `DESPLIEGUE.md` §5. Sin la variable la orden no escribe nada, nombra lo
que falta y sale con **código 2**, propio y distinto del 1 de cualquier otro rechazo, para que
un guion pueda separar «falta la credencial» de «la lectura falló».

La orden tarda minutos a propósito: la fuente concede 2.000 inspecciones al día y 600 por
minuto por propiedad, se pide una URL por petición y se van espaciando. Al pasar de ~2.000 URL
publicadas la lectura pasa sola a **muestreo por familia**, con el tamaño de muestra escrito en
cada entrada.

**La familia Obra** (Historia 22.8) se mide en esta serie y en ninguna otra todavía. Su censo
son las rutas `/obra/…` del **sitemap publicado** —nunca una página `noindex`—, que se pide al
sitio en línea o se lee de `--sitemap <fichero>`; sin sitemap legible, o con uno que no trae
ninguna Obra, la familia va a `sinLeer` con su motivo, jamás a cero. Cada familia de la entrada
anota qué conjunto midió, `censo: publicadas | sitemap` (las entradas viejas no lo traen y se
siguen leyendo), y el `publicadas` de la entrada suma solo las cuatro de siempre. Mientras
`SM11_VIGENTE` (`src/lib/umbrales.ts`), Autor y Obra se leen **enteras** después de reservar el
suelo de las demás —si no caben, se muestrean y se dice—, y el informe da la línea SM-11: Obra
frente a Autor de la misma lectura y, desde `PRIMER_DESPLIEGUE_DE_OBRAS` más
`SEMANAS_HASTA_JUZGAR_SM11`, «toca juzgar SM-11: lo decide Héctor».

**Los Directorios** (`/autores/` y `/obras/`) son una familia propia, `directorio` (Historia
26.7): nunca Autor ni Obra. Las siete familias —la séptima, `personaje`, desde la Historia 35.3—
las declara solo `src/lib/superficies.ts` (`FAMILIAS`), y cada serie deriva de ahí su subconjunto con
nombre (`FAMILIAS_DE_LA_SERIE`, las siete, aquí). El Directorio se mide con su censo de lo publicado y se anota con
`censo: publicadas`; son dos URL, así que se lee entera. Mientras rija SM-11 no le quita
presupuesto a Autor ni a Obra: su suelo no se reserva por delante de ellas, sino que sale de lo
que queda tras leerlas enteras, y con un presupuesto tan justo que no sobre ni una petición lo
paga el suelo de Cita (dos por debajo del mínimo); si no queda nada, va a `sinLeer` con su motivo. **El `publicadas` de la entrada sigue sumando
solo las cuatro de siempre** —Cita, Autor, Tema y Colección—: la Obra, el Directorio y el Personaje
(«Personaje», con su censo de lo publicado —también los `noindex` bajo `MIN_CITAS_POR_PERSONAJE`—;
sin Personajes publicados no tiene URL) van cada uno en
su familia, para que el total siga siendo comparable. Una lectura fallida va a `sinLeer`
con su motivo, jamás a cero, y las entradas anteriores, sin `directorio`, se siguen leyendo.

## Leer el tráfico orgánico

Un sustituto de SM-2 sale de Search Console por mes, y se versiona igual que la indexación:

```
npm run trafico              # lee los 16 meses que conserva la fuente e informa. NO escribe nada.
npm run trafico:registrar    # además anota los meses leídos en la serie.
npm run trafico -- --meses 2 # solo los dos últimos (1–16), incluido el mes en curso.
```

La serie vive en `corpus/serie-de-trafico.yml`, **una entrada por mes** (`mes: "AAAA-MM"`) con
`leidoEl`, clics, impresiones, CTR y posición en total y por familia. Una segunda lectura del
mismo mes **reemplaza** a la primera: releer agosto en septiembre corrige agosto, no añade otra
fila. Se piden solo datos definitivos (`dataState: final`), que llegan con unos 3 días de
retardo: lleva `parcial: true` el mes en curso y también el anterior mientras su último día
caiga dentro de ese retardo. **Registra a partir del día 4 de cada mes**, que es cuando el
anterior queda cerrado. Un total que llega sin filas no es un cero: la fuente aún no tiene
datos definitivos, y el mes no se escribe.

**Son clics de Search Console, un sustituto de SM-2 y no sus sesiones.** Se comparan entre
meses de esta serie, nunca contra una cifra de sesiones. Y el `total` sale de una consulta sin
dimensiones, que no es la suma de las familias y difiere en los dos sentidos: la consulta por
página omite las filas anonimizadas (la suma queda por debajo) y agrega por página donde el
total agrega por propiedad (la suma puede quedar por encima).

La familia de una URL sale **del censo de lo publicado**, nunca del prefijo de la ruta. Lo que no
casa —la portada, páginas 2+, Citas retiradas, otro host como `www.`— se suma en
`fueraDelCenso`, que se escribe y se informa: nunca se descarta en silencio. La familia Obra no
se cuenta todavía (`FAMILIAS_DEL_TRAFICO` son todas menos `obra`), ni una familia sin URL
publicadas. Los Directorios (`/autores/` y `/obras/`) cuentan desde la Historia 26.7 en su
familia, `directorio` («Directorio» en el informe), y no en Autor ni en Obra; las Páginas de
Personaje, desde la 35.3, en `personaje` («Personaje»), con su censo de lo publicado. **Cada pasada
reatribuye los meses pasados con el censo de hoy**: una Cita retirada desde entonces pasa a
`fueraDelCenso`, y lo que de los Directorios estaba en `fueraDelCenso` pasa a `directorio` en
cada mes que se relee tras la 26.7 —los 16 en una pasada sin `--meses`; con `--meses N`, solo
esos, y los demás siguen con la atribución anterior hasta que se relean—.

**Ausencia antes que cero.** Un mes cuya consulta falla no se escribe y conserva su entrada
anterior; sale nombrado en `sinLeer` del informe con su motivo. Una familia cuya consulta por
página falla va a `sinLeer` de la entrada, salvo que el mes ya tuviera familias registradas: entonces
el mes entero se trata como sin leer y la entrada previa se conserva. Jamás se escribe cero por
un fallo; una familia leída sin filas sí es un cero real.

Usa la misma credencial que la indexación, `SEARCH_CONSOLE_CREDENCIALES`, con la cuenta dada de
alta **como propietaria** (`DESPLIEGUE.md` §5).
Sin ella no escribe nada y sale con **código 2**, igual que con una bandera desconocida o un
`--meses` mal formado; sale con **1** si no pudo leer el corpus o la serie, si no pudo leer
ningún mes o si falla la escritura, y en esos casos tampoco escribe nada. Ningún módulo de `src/` lee la serie (AD-24).

## Leer la demanda por página

FR-49 prioriza el sembrado por demanda, y la demanda sale de Search Console **por página** —
nunca por consulta, que llega anonimizada—, repartida por Autor, por Cita y por familia:

```
npm run demanda              # lee la ventana de 28 días e informa. NO escribe nada.
npm run demanda:registrar    # además anota las ventanas leídas en la serie.
npm run demanda:registrar -- --rellenar   # y los meses cerrados de los 16 que falten.
```

La serie vive en `corpus/serie-de-demanda.yml`, **una entrada por ventana** con `desde`,
`hasta`, `clase` (`"28-dias"` o `"mes"`) y `leidoEl`; la clave de reemplazo es el par
`desde`–`hasta`. La ventana de 28 días termina en el último día con datos definitivos —hoy
menos los 3 de retardo de `dataState: final`— y empieza 27 antes, así que dos lecturas del
mismo día dan la misma ventana y la segunda **reemplaza** a la primera. La **primera lectura**
—la serie no tiene ninguna entrada `mes`— lee además, una entrada cada uno, los meses
**cerrados** de los 16 que conserva la fuente; las siguientes, solo la de 28 días. **Tras la
primera lectura, la serie mensual solo crece con `--rellenar`**, que pide además los meses
cerrados de los 16 que falten en la serie: es la vuelta atrás de un mes que falló en la primera
lectura y la forma de añadir cada mes que se cierra después. Sin la bandera, ninguno se pide.

**Las ventanas de 28 días se solapan y no se suman** entre sí ni con las mensuales: cada una es
una foto de su ventana. Las fechas de la fuente van en hora del Pacífico, y la ventana se
calcula con el calendario local de quien ejecuta la orden.

**Atribución por el prefijo más largo.** Una ruta es de Cita si, normalizada, es
`/cita/<slug>` del host canónico —decodificada y en minúsculas—, esté publicada o retirada.
Su dueño es el slug de `corpus/autores/` —o, desde la Historia 35.2, de `corpus/personajes/`— que,
seguido de guion, sea el prefijo más largo del slug en la unión de los dos —`seneca-el-viejo-…` no es
de `seneca`, `bruce-wayne-…` es del Personaje y no del Autor `bruce`, y un slug igual al del dueño no
es suyo—, por `dueñoPorPrefijo` de `tools/lib/autoria.ts`, el mismo dueño que usa retirar un Autor. La
de un Personaje cuenta en su Personaje (`personajes` de la entrada, que se omite vacía: las entradas
anteriores no la traen) y el informe la da «Por Personaje»; Σ `citas` + `resto` = Σ `autores` + Σ
`personajes`. Se cuentan los Autores activos, como antes —no los retirados—, más los Personajes. Una
ruta de Cita sin prefijo de dueño va a `sinAutor` y el informe la nombra. Una Cita
con menos de `MIN_IMPRESIONES_POR_FILA` (5) impresiones no se versiona en `citas`: se suma en
`resto` —cuyo `filas` cuenta Citas, no filas de la fuente—, y sí cuenta en su Autor. El reparto por familia es el de la serie de tráfico
(`agregarPorFamilia`, con su `fueraDelCenso`), así que una Cita retirada cuenta en su Autor y,
por familia, fuera del censo. Los Directorios (`/autores/` y `/obras/`) no son ruta de Cita: no
cuentan en ningún Autor y, por familia, cuentan en `directorio` (Historia 26.7;
`FAMILIAS_DE_LA_DEMANDA`, todas menos `obra`) **en las ventanas leídas desde entonces**; las
Páginas de Personaje, desde la 35.3, en `personaje` («Personaje»). La
demanda no relee lo registrado —`--rellenar` solo pide los meses que faltan—, así que las
ventanas anteriores a la 26.7 conservan los Directorios en `fueraDelCenso`: la serie mezcla las
dos atribuciones y no se comparan sin decirlo.

**Ausencia antes que cero.** Una ventana cuya consulta falla, o cuyo reparto no se puede
componer, no se escribe —se conserva la entrada anterior si la había— y sale en el `sinLeer`
del informe con su motivo. Una ventana que llega **sin ninguna fila** sí es una lectura —toda
ventana que se pide ya salió del retardo de los datos definitivos— y se escribe sin Autores y
con `vacia: true`: «sin demanda» no es «no leído». La serie **no entra** en `src/lib/objetivo.ts` ni en `npm run huecos` en este ciclo,
y ningún módulo de `src/` la lee (AD-24).

Misma credencial que la indexación y el tráfico, `SEARCH_CONSOLE_CREDENCIALES`, con la cuenta
dada de alta **como propietaria** (`DESPLIEGUE.md` §5). Sin ella no escribe nada y sale con
**código 2**, igual que con una bandera desconocida; sale con **1** si no pudo leer el corpus o
la serie, si no pudo leer ninguna ventana o si falla la escritura, y entonces no escribe nada.

### Qué Obras curar primero (Historia 33.3)

```
npm run obra -- curar-primero   # informa. NO escribe nada.
```

Lee las Citas publicadas, los Autores, las fichas de Obra y esta serie, y lista las Obras
publicadas **con edición cotejada** y, desde la Historia 35.9 (FR-62 v9.1), las **con derechos
vigentes** —cuyas ediciones van solas (FR-70); también la de un Personaje sin Autor, cuyas Citas
cuentan por su Personaje, con el filtro de `obrasDelConjunto`—, cuya línea lo dice («con derechos
vigentes: sus ediciones van solas»); las demás, de dominio público y sin cotejada, se cuentan sin
listarlas («Fuera por no tener edición cotejada ni derechos vigentes»). Cada una sale con su
ficha, su título, su Autor, cuántas ediciones declara y, si alguna lo es, cuántas son de una
tienda sin marca. La
regla vive solo en `tools/lib/curarPrimero.ts`, pura y con los efectos inyectados (AD-22). Ordena
por la demanda de la ventana `28-dias` de `hasta` más reciente, nombrada en el parte: impresiones
y clics de las Citas de esa ventana que resuelven a la Obra (impresiones, clics y nombre de ficha
para desempatar); las mensuales no se usan y las ventanas no se suman. Esa cifra es
**provisional** —la serie no cuenta la Página de Obra— y **cota inferior** —lo de `resto` no se
atribuye—, y el parte dice cuántas Citas de la ventana no cuentan. **Sin ventana de 28 días
legible** —la serie vacía, como hoy, solo mensuales o una entrada ilegible; y es ilegible también
la que repite una Cita en sus filas, la `vacia: true` con filas y la misma ventana dos veces— cada
Obra sale «sin cifra» con ese motivo, nunca 0, y la lista va por nombre de ficha, que no es de prioridad; una
Obra sin Citas en una ventana leída, o una ventana `vacia: true`, sí da 0, y es una lectura. Con
la familia Obra congelada lo dice con su jornada y no propone nada. No propone ediciones ni
tiendas ni sugiere encender o solicitar nada. Códigos: 0 si informó; 1, sin escribir, si el
Corpus, una ficha o el fichero de la serie no se dejan leer; 2 con una bandera desconocida o un
argumento de más. Lee la serie con `leerEntradasDeLaSerieDeDemanda`, que no juzga las entradas
—`leerSerieDeDemanda` lanzaría ante una mal formada—, y tampoco la importa ningún módulo de
`src/`, `integraciones/` ni `astro.config.mjs` (AD-24).

## Desplegar el receptor de la medición

El esquema de D1 cambia solo por migraciones aditivas (`medicion/migrations/`, AD-14), y cuando
cambian el vocabulario o las columnas el orden es **migración, receptor, sitio**. Lo cumple una
orden, con `wrangler` fijado a 4.151.1 y `--remote` o `--local` siempre explícito:

```
npm run medicion -- desplegar   # migra en remoto, despliega, comprueba con balizas, baraja, escribe la huella
npm run medicion -- comprobar   # que el receptor en vivo guarda lo que dice la huella y numera al azar
npm run medicion -- local       # D1 local migrado y wrangler dev en :8787, en primer plano
npm run medicion -- ensayo      # la secuencia de desplegar contra el receptor local, sin migrar ni desplegar
```

**`desplegar` y `comprobar` son actos de Héctor**, con `MEDICION_ENDPOINT` y sesión de `wrangler`:
ningún agente los corre, ni `wrangler deploy`, ni nada con `--remote`. `local` y `ensayo` no tocan
nada remoto. Códigos: **2** si la invocación no vale, si falta `MEDICION_ENDPOINT` (o no es
`http(s)://`, o apunta a la máquina propia) o si `wrangler` no tiene sesión, siempre antes de tocar nada; **1** para todo lo
demás, con el parte de lo que quedó aplicado y los instantes para Time Travel. `desplegar` coteja
el receptor de la rama siempre contra el vocabulario de `origin/main` —el sitio en vivo; haz
`git fetch` antes— y contra la huella si la hay, juzga las cuotas **antes de migrar** (si hoy el
barajado o la lectura de la orden no cabrían, sale con 1 sin tocar nada; abajo, «La cuota de
lectura»), se para en el primer fallo, no reintenta
migraciones ni despliegues, borra sus balizas pase lo que pase, no baraja si el `rowid` de las
balizas es contiguo ni si el barajado (unas tres filas escritas por fila, más otro tanto de lo
escrito en 24 h de reserva para el resto del día) no cabe en
`CUOTA_DE_FILAS_ESCRITAS_POR_DIA_EN_D1` —se repite otro día, nunca troceado—, da los recuentos de
antes y de después por (jornada, evento) y escribe la huella **solo en su último paso**. No hace
commit: la huella la commitea Héctor, y el sitio se despliega después. El orden de cada
subcomando y sus paradas viven en `tools/lib/medicion.ts`, con sus efectos inyectados (AD-22), y
`tests/unit/medicion-secuencias.test.ts` los recorre con un D1 en memoria; el paso a paso, la
reversión y Time Travel, en `DESPLIEGUE.md` §3.

### La cuota de lectura (Historia 23.13)

D1 cuenta las filas leídas **por cuenta** y al día: `CUOTA_DE_FILAS_LEIDAS_POR_DIA_EN_D1` (5 millones,
plan gratuito, en `src/lib/umbrales.ts` junto a la de escritura). Las tres órdenes que recorren la tabla
—la lectura, `desplegar` y `comprobar`— juzgan **su coste entero antes de leer ninguna fila salvo el
`COUNT(*)` que da N**: primero `d1 info`, cuyo `rows_read_24h` es precondición (sin él, 1 sin leer
ninguna fila de la tabla); si lo leído en 24 h ya está en la cuota, 1 sin el `COUNT(*)`; si no, el
`COUNT(*)` y el juicio: N × la **lista declarada** de las sentencias de esa orden que recorren la tabla
(`recorridosDeLaLectura`, `recorridosDeDesplegar`, `recorridosDeComprobar`; sin índice por `ruta`,
cada intento de baliza cuenta), más **otro tanto de lo leído en 24 h de reserva**, dentro de la
cuota. Es una estimación y una cota inferior. Si no cabe, sale con 1 sin trocear y se repite otro
día. **Un solo juez**, `juzgarCuota` de `tools/lib/medicion.ts`, juzga la escritura del barajado y la
lectura de las tres: ninguna orden escribe el suyo. `desplegar` juzga dos veces —la primera,
escritura y lectura juntas antes de migrar; la segunda, antes de barajar, con el mayor de `d1 info` y
lo del primer juicio más lo ya leído; si no cabe, no baraja ni escribe la huella—; `comprobar` juzga
antes de la primera baliza; la lectura, tras lo local, antes de su primera consulta, y su informe da
aparte la **medida**, la suma de los `rows_read` de su pasada. Una sentencia nueva que recorra la
tabla **entra en la lista de su orden**: la prueba de `tests/unit/medicion-secuencias.test.ts` falla
si una orden envía una que su lista no declara. **La cuenta de Cloudflare aloja una sola base D1, la
de la medición** (`d1 info` cuenta solo esta base): crear otra reabre la regla. Sin confirmar: que pasar
la cuota de lectura pare también los `INSERT` del receptor. Cotejar `rows_read_24h` con la medida es
de Héctor (`DESPLIEGUE.md` §3, «La cuota de lectura de D1, orden por orden»).

### Leer la línea base (Historia 23.10)

```
npm run medicion                # sin subcomando: lee D1 en remoto, informa y no escribe nada
```

**Es solo lectura**, con `--remote` explícito: sesión de `wrangler`, el Corpus de este equipo —del
que sale el censo—, `d1 info`, el `COUNT(*)` y el juicio de la cuota de lectura (arriba), y cinco
recuentos agrupados con `d1 execute` de las jornadas UTC cerradas. No pide `MEDICION_ENDPOINT`, no escribe en D1 ni en el repositorio, no ordena ni nombra
el `rowid` —una prueba estrecha de `tests/unit/orden-de-llegada.test.ts` exige que en `tools/` solo
lo nombren el barajado y la lectura de las balizas— y no hay punto final de lectura. Códigos: **2**
sin sesión o con cualquier bandera o argumento (la lectura no lleva opciones); **1** si un valor de
`src/lib/umbrales.ts` que lee no se sostiene (una jornada que no existe, un mínimo que no es un entero
positivo, una ruta de pasada que el sitio no declara) —se juzga antes de tocar nada—, si la sesión no
se deja leer, si el Corpus no se deja leer, si `d1 info` no trae `rows_read_24h` o la cuota de lectura
no cabe, o si ninguna consulta trae recuentos con forma («ninguna consulta con forma», aunque `d1 info`
diera sus cifras); 0 si alguna los trajo. Las filas escritas y el tamaño van a «Sin leer» cada una por
su lado. El detalle, en `DESPLIEGUE.md` §3, «Leer la línea base». Una consulta que falla va a «Sin leer» y lo
que depende de ella se omite, nunca como cero. Va con `--remote`, así que, como todo lo de arriba con
`--remote`, la corre Héctor y no un agente; cada lectura son seis recorridos de la tabla —el
`COUNT(*)` y sus cinco consultas—, que D1 cuenta contra su cuota de lectura.

La secuencia (`leer`, con `Efectos`) vive en `tools/lib/medicion.ts`; todo lo demás —descuentos,
censo, tramos, tasas, líneas base, firmas, ventanas y el informe— en `tools/lib/lineaBase.ts`, puro
y probado con respuestas fijas en `tests/unit/linea-base.test.ts`. La superficie de cada registro
sale del censo de hoy (`rutasPublicadas`) y de `src/lib/superficies.ts`, **nunca del prefijo de la
ruta**; la unidad de línea base, del campo `lineaBase` de la superficie (`superficieDeLineaBase`),
que la orden lee sin nombrar ninguna ruta. Ningún módulo de `src/`, `integraciones/` ni
`astro.config.mjs` la importa ni la nombra.

**Las constantes que la gobiernan son de `src/lib/umbrales.ts` y las de valor son de Héctor**:
`MIN_LECTURAS_DE_LINEA_BASE` (300, el valor de Héctor, desde la 23.11), `DESPLIEGUE_DE_LA_LECTURA`
(2026-10-25, la jornada UTC en que la 23 llegó al sitio en vivo; se lo dio la 23.11, en un commit
aparte),
`PASADAS_QUE_ESCRIBEN_EN_PRODUCCION` (vacía; la anota él el día de la 25.3 y de la 25.7) y
`SM12_CON_FACEBOOK` (apagada; la enciende él en la 25.7), `DESPLIEGUE_DE_CITAR_Y_LLEVARSE` (sin
valor; la jornada UTC en que termina «Desplegar» de la Épica 30, que pone él en un commit aparte) y
`DESPLIEGUE_DE_LA_ATRIBUIDA` (sin valor; la jornada UTC del primer día con una Cita atribuida
publicada en vivo, nunca la del merge; su corte parte `sm8` y `continuacion-de-cita`, y SM-C5 la
declara entre sus llegadas — Historia 35.7).
Ningún agente les da valor. Los **cortes de
serie** viven en `CORTES_DE_SERIE_DECLARADOS`, una lista de constantes de despliegue sin ninguna
fecha escrita —`CORTES_DE_SERIE` filtra las que llegaron y `CORTES_DE_SM8` es su proyección—: un
corte nuevo entra con su historia y su constante, nunca con un literal. El de la Épica 30 (Historia
30.1) parte solo la serie `continuacion-de-cita`: la continuación de la Página de Cita (SM-4), su
SM-3 y SM-C5 se leen en la intersección de su tramo y del de `lectura`, y SM-5, SM-7, SM-C3 y las
demás superficies siguen en el de `lectura`. Con el corte llegado, SM-C5 abre su línea base tras
la llegada y ninguna ventana la cruza; sin él, juzga como antes y nombra la llegada pendiente. Si
su señal salta, el informe nombra su palanca —quitar los tres desplegables o bajarlos tras las
Rutas de salida—, que decide Héctor. Una tasa nueva que se juzgue
por ventanas entra en la tabla de `juiciosPorVentanas` (`JUICIOS_POR_VENTANAS`) de
`tools/lib/lineaBase.ts`. Ninguna prueba fija el valor de esas constantes: siguen el que tengan, para
que darles valor (23.11, 25.7, 26.11) no ponga la principal en rojo. La orden dice «cerrada»,
nunca «buena»: que una línea base es buena lo anota Héctor en `DESPLIEGUE.md` §3.

## Pedir rastreo de unas pocas URL, y anotarlo

Google conoce las 1.715 URL y aun así indexa 2 de cada 80: no es descubrimiento, es que un
sitio nuevo sin enlaces entrantes no recibe presupuesto de rastreo. Se puede pedir rastreo
de una selección corta en Search Console — **a mano, y solo una persona**: la API de
inspección informa y no solicita, y la Indexing API solo admite ofertas de empleo y
retransmisiones. La orden no pide nada; **anota lo que ya se pidió**:

```
npm run rastreo                                          # lista lo pedido. NO escribe nada.
npm run rastreo -- --registrar <url> [<url>...]          # anota lo que ya se cursó
npm run rastreo -- --registrar <url> --fecha 2026-09-04  # con su fecha real, si fue otro día
```

Sin el registro no sirve de nada haber pedido: cuando `corpus/serie-de-indexacion.yml`
muestre movimiento en una familia, esto es lo único que dirá si esas URL entraron **porque se
pidieron** o porque les tocaba. La consulta cruza los dos ficheros y dice de cada familia
cuántas de sus URL se pidieron frente a cuántas están indexadas.

`corpus/peticiones-de-rastreo.yml` **solo añade**, y es lo contrario de su vecina. La serie
mide un estado y por eso reemplaza por fecha; esto registra actos, y pedir la misma URL dos
días son **dos peticiones** — borrar la primera perdería justo el dato de si repetir sirve.

**La selección la escribe una persona.** La orden no elige y solo se niega a dos cosas: a
anotar una URL que el sitio no publique —una ruta inexistente, un listado paginado, la
búsqueda— y a anotar más de diez de golpe, porque §4.17 declara que pedir rastreo de 1.715
URL no es una petición, es ruido. Un rechazo sale con código 1; una bandera mal escrita, con
2. No se anota nada que no corresponda a una petición real: una entrada inventada es peor que
no tener el registro. Mientras la familia Obra esté congelada (`CONGELACION_DE_OBRAS`, Historia
22.8), toda URL de Obra se rechaza con 1, nombrando la congelación. Una petición de uno de los
Directorios (`/autores/` y `/obras/`) se anota —el sitio la publica, y `/obras/` no es una Obra:
la congelación no la alcanza— y la consulta la cuenta en su familia, «Directorio» (Historia
26.7, `FAMILIAS_DEL_RASTREO`); «sin familia» queda para la portada y para una Obra, que el
rastreo no cuenta todavía. Una Página de Personaje indexable se anota y cuenta en «Personaje»; la
que se sirve `noindex` por estar bajo `MIN_CITAS_POR_PERSONAJE` se rechaza con 1, con un motivo que
nombra ese umbral y no el de la Obra (Historia 35.3b).

## Anotar lo que se publica en el canal

Se publica a diario en varias cuentas, y sin registro a los 90 días no se distingue «la
página no trae visitas» de «se publicó la mitad de las semanas». La orden no publica nada;
**anota lo que ya se publicó**, una publicación por invocación:

```
npm run canal                                                  # por semana ISO y red. NO escribe nada.
npm run canal -- anotar facebook foto /cita/<slug>/            # anota lo publicado hoy (marcado: false)
npm run canal -- anotar instagram foto https://<dominio>/cita/<slug>/?de=instagram   # marcado: true
npm run canal -- anotar tiktok reel - --fecha 2026-10-08 --nota "vídeo del Kit"      # sin enlace
```

La red es una del conjunto cerrado de `src/lib/redes.ts`; el formato, `foto`, `reel`, `pieza`
o `historia`; la ruta, una que el sitio **publica** —la juzga `rutasPublicadas`, igual que en
rastreo— o `-` si no enlaza. Se acepta la URL entera y se guarda la ruta. `--nota` se guarda tal
cual y se omite si no se da.

**El campo `marcado` es la mitad del cierre de la 18.2.** Vale `true` si el enlace tecleado
llevaba `?de=<red>` con la misma red de la publicación y `false` si no llevaba marca; un
enlace marcado para **otra** red se rechaza, porque sus visitas se atribuirían a otra cuenta.
Lo que va con `-` no lleva el campo. Pega el enlace del Kit, que ya sale marcado, y no la ruta
a pelo. **Un enlace con `?via=` también se rechaza** (Historia 23.6): es la Marca de difusión,
la de un visitante que comparte con un botón del sitio, nunca la de una cuenta propia, y sus
visitas contarían como difusión.

Un rechazo de lo dicho —red ajena, formato desconocido, ruta no publicada, enlace marcado para
otra red, enlace con `?via=`, fecha futura, un Corpus o un registro ilegibles— sale con código
1; la forma de la invocación —bandera mal escrita o repetida, argumentos de menos o de más,
`--fecha` sin forma de jornada, `--nota` vacía—, con 2. En ninguno de los dos casos se escribe
nada.

`corpus/publicaciones-de-canal.yml` **solo añade**, como `peticiones-de-rastreo.yml` y al
revés que las series: dos fotos el mismo día en la misma cuenta son dos publicaciones. Se
escribe por `appendFile` tras validar el fichero y la entrada, y se relee después para
comprobar que la última entrada es la nueva; un fichero ilegible —o una entrada a mano con una
red, un formato o una fecha imposibles— se niega sin tocarlo. La consulta desglosa a dónde
enlaza cada semana y red —Cita, Autor, Colección, Directorio, portada, «otra», «ya no se publica» y
«sin enlace»— con la familia sacada del censo (`FAMILIAS_DEL_CANAL`; un enlace a los Directorios
—`/autores/` y `/obras/`— sale como «Directorio» desde la 26.7, uno a una Página de Personaje como
«Personaje» desde la 35.3, y uno a un Tema o a una Obra, como «otra»), cuenta los días con `foto` y los enlaces marcados, y
da por red la racha actual y la máxima de semanas ISO **consecutivas** con foto los 7 días y
todo enlace marcado: «La 18.2 se cierra con 4: lleva N». Ningún módulo de `src/lib/` lo lee
(AD-24), y el fichero se versiona con su cabecera y la lista vacía: ningún agente anota
publicaciones que no ha hecho.

### Anotar una señal externa

La misma orden anota los enlaces hacia el sitio desde fuera (Historia 21.4), para que cuando
`serie-de-indexacion.yml` se mueva se sepa si antes hubo una señal y de qué clase:

```
npm run canal -- senal https://www.tiktok.com/@sabiduriabolsillo / --tipo propia     # la bio, hoy
npm run canal -- senal https://linktr.ee/sabiduriadebolsillo /?de=instagram --tipo propia --fecha 2026-10-08
npm run canal -- senal https://blog.ejemplo.org/resena /cita/<slug>/ --tipo ajena --nota "reseña"
npm run canal -- senal https://foro.ejemplo.org/hilo /cita/<slug>/?via=whatsapp --tipo ajena   # compartido: true
npm run canal -- senal https://blog.ejemplo.org/resena /cita/<slug>/ --tipo ajena --retira 2026-10-09
```

`--tipo` es obligatorio: **propia** si el enlace lo puso Héctor —la bio de TikTok, el
Linktree, el campo web de Facebook—, **ajena** si lo puso un tercero. El origen es una URL
`http(s)` pública que no sea del dominio propio ni de ningún subdominio suyo, y se guarda tal
cual se tecleó. El destino se recorta y se juzga como la ruta de `anotar` —`rutasPublicadas`,
sin `?…` ni `#…`, ruta del censo— y lleva `marcado: true` solo si su cadena de consulta traía
`?de=<red>`. **`?via=` en el destino** (Historia 23.6) se rechaza en una **propia** —es la
marca de un visitante, no la de una cuenta—, y en una **ajena** se coteja con la regla de
`?de=` contra los destinos de compartir (`DESTINOS_VALIDOS`): uno del conjunto, y uno solo (el
mismo dos veces vale); entonces la entrada lleva `compartido: true`, y una propia a mano con
el campo no se deja leer. `--fecha` y `--nota` funcionan como en `anotar`, salvo que la fecha
**puede ser anterior al canal**: una bio o un enlace ajeno pueden existir de antes.

Código 1 si lo dicho se rechaza: un origen que no es una URL http(s) absoluta, que es del
dominio propio o de un subdominio suyo, localhost, una IP, un host sin punto o una URL con
usuario o contraseña; un destino que el sitio no publica; una marca ?de= de una red que no
existe, o más de una distinta; una marca ?via= en una propia, o en una ajena de un destino que
no existe, o más de una distinta; una fecha futura; un --retira sin señal igual viva en esa
fecha; o un registro que no se deja leer. Código 2 si falla la forma de la invocación: sin
--tipo o con un tipo que no es propia ni ajena; una bandera desconocida o repetida; argumentos
de menos o de más; un --fecha o un --retira sin forma de jornada; una --nota vacía; --tipo o
--retira fuera de senal. Ninguno de los dos escribe nada.

Cada suborden lee solo su registro: un `senales-externas.yml` roto no impide `anotar`, ni un
`publicaciones-de-canal.yml` roto impide `senal`. La consulta enseña lo que pudo leer,
nombra lo que no y sale con 1.

`corpus/senales-externas.yml` **solo añade**, con la misma escritura que las publicaciones.
Anotar dos veces el mismo enlace —mismo origen, destino y tipo— se admite con un aviso
(«ya hay una igual del AAAA-MM-DD»), y la consulta cuenta **enlaces distintos**, no entradas.
**Una señal anotada por error se deshace con `--retira <fecha>`**, que anota una entrada
nueva con `retira:` y la misma terna; la consulta deja de contar la retirada. Nada se
reescribe.

La consulta `npm run canal` da un bloque «Señales externas» que separa propias de ajenas, por
fecha, con origen, destino y familia del destino, y señala la ajena que lleva `?de=` («copia
un enlace del Kit») y la que lleva `compartido` («copia un enlace compartido»; pueden ir los
dos, y basta con que los lleve una de las anotaciones vivas del mismo enlace). **La 18.1 no se
cierra con señales propias, sino con la primera ajena**, y la consulta la nombra con su fecha,
origen y destino. Las propias de la semana del ciclo se anotan el día que se ponen; a los 14
días de la primera, se mira a mano en el informe de Enlaces de Search Console si su dominio
figura como dominio de referencia y se anota a mano como comentario al final del fichero. La
consulta dice si eso «aún no toca» o está «pendiente desde AAAA-MM-DD». La orden no lee Search
Console ni hace peticiones de red, el sitio no lee el fichero (AD-24), y se versiona con su
cabecera y `senales:` vacío: ningún agente anota señales que no ha visto.

## Documentar una Cita ya publicada

Las Citas anteriores a la v3 se publicaron cuando la Procedencia se tecleaba, y siguen en
el censo de `corpus/pendientes-de-cotejo.yml` porque no tienen documento. Darles uno es lo
que hace la Historia 11.4, y se hace con esta orden — **nunca** editando el `.md` a mano y
borrando la línea del censo:

```
npx tsx tools/recuperar.ts "<url de la Fuente>"      # primero, el documento
npm run documentar -- <slug-de-cita> corpus/fuentes/<documento>.txt
npm run documentar -- <slug> corpus/fuentes/<doc>.txt --texto "<el texto literal de la edición>"
npm run documentar -- --retirar <slug> "<motivo>"
```

**Nada se escribe si el texto no aparece literal en el documento.** Es la puerta entera: si
documentar se pudiera hacer sin cotejar, sería teclear una Procedencia con más pasos. La
obra y el año salen del documento —no hay banderas `--obra` ni `--año`— y documentar
**saca la Cita del censo en el mismo gesto**, porque una Cita que declara Fuente y sigue
censada rompe la construcción, y un slug del censo sin Cita publicada también.

**Y la orden ya no ata una Cita a un documento firmado por otro** (FR-23). Coteja el Autor
que la Cita declara —por el `nombre` de su ficha en `corpus/autores/`— contra el que
declara el documento, con la misma comparación que usa `extraer`, y se niega con código 1
cuando no concuerdan; también cuando el documento declara un autor que no sabe interpretar.
Importa más de lo que parece porque documentar **descensa**: sin esta puerta, una Cita
atada al documento de otro no solo quedaba mal atribuida, sino que salía de
`pendientes-de-cotejo.yml` y quedaba registrada como verificada. Si el documento no declara
autor —o firma «Anónimo»—, documenta igual y el parte lo dice: «Autor: sin cotejar».

**Cuando el cotejo falla, casi siempre es la puntuación.** El texto se tecleó en la v1
normalizando comas y puntos finales, y la edición dice lo mismo con otros signos. Eso se
corrige con `--texto`, que restituye el texto literal de la edición: el texto nuevo también
tiene que aparecer literal en el documento —si no, se estaría inventando— y tiene que
parecerse al publicado por encima de `MIN_PARECIDO_PARA_CORREGIR` (0,85 sobre la forma
canónica de AD-3), que es lo que impide cambiar una Cita por otra de la misma página. El
slug **no** se recalcula aunque el texto cambie: es la URL (AD-4). Con `--texto` también, los
saltos de verso los toma la orden del documento de verso de la Cita, **no de lo tecleado**: un
salto tecleado sin respaldo queda en espacio y el parte lo dice (Historia 29.1). Para elegir
ese documento la orden lee las cabeceras de todo `corpus/fuentes/` (unos 2–3 s), y si alguno no se
puede abrir se niega con 1 sin escribir; un documento que se abre pero cuya cabecera no se entiende
no cuenta como candidato, y de él no salen saltos (la Cita queda en una línea, como hoy).

**Los saltos de verso de lo ya publicado se restituyen con una orden** (Historia 29.2, AD-29):

```
npm run documentar -- --restituir-saltos --seco          # el parte entero, sin escribir nada
npm run documentar -- --restituir-saltos [<slug>...]     # escribe; sin slugs, todas
```

Decide cada Cita —las publicadas y, aparte, las candidatas de `corpus/_revision/`— con
`saltosDeLaCita` de `tools/lib/lineas.ts`, la misma función que la puerta del build, y reescribe
**solo la línea `texto:`** del fichero, y solo si lo nuevo colapsa a lo publicado (NFR-12): slug,
nombre de fichero, URL y los demás campos quedan byte a byte. Se queda en una línea la Cita sin
documento (el censo, o sin Fuente u obra), la que no se localiza en su documento, la de documento
en prosa (`prosa-por-lineas`, `prosa-ajustada` o `indeterminada`) y la de documento de verso sin
saltos en su tramo; el parte las cuenta por motivo. Dos documentos de verso que le darían saltos
distintos son un **conflicto**: no se toca, el parte lo lista con los dos documentos y el build
solo avisa —lo decide una persona—. Primero decide todo y después escribe; si una escritura falla,
devuelve lo ya escrito —y el propio fichero que falló— a su contenido original y sale con 1;
un fichero que cambió en disco entre la decisión y la escritura cuenta como escritura fallida, y
no se pisa. Las fechas se cuentan antes de escribir. Es idempotente. El parte dice además
cuántas Páginas de Cita y listados cambian de fecha (la relación de AD-27) y recuerda
`npx tsx tools/avisar.ts --ensayo --desde <A> --hasta <B>`. Códigos: 2 la forma (bandera
desconocida o repetida, junto a `--restituir-traduccion`, `--retirar` o `--texto`); 1 un slug que
no es de ninguna Cita o una nombrada sin documento, un Corpus ilegible o una escritura que falla;
0 en lo demás, también con una nombrada en prosa, sin saltos en su tramo, que no se localiza o en
conflicto: el parte dice por qué se queda como está.
Lee todo `_revision/` y tarda minuto y medio sobre el Corpus real.

**El build rompe ante una Cita de documento de verso sin sus saltos** (regla 4 de la puerta del
salto), con la orden exacta: con una, en su fallo; con varias, una sola al final con todos los
slugs. **La orden sin `--seco` la corre Héctor** —ningún agente— en un commit propio de
`corpus/`, y se repite tras cada puesta al día de la rama con la principal: lo sembrado allí llega
en una línea. Hasta ese commit, el build de la rama sobre el Corpus real está en rojo a propósito.

**De una obra traducida se conserva lo que la Fuente declara** (Historia 19.1). `recuperar`
registra el traductor en la cabecera del documento (`traductor:` y, si consta,
`añoDeTraduccion:`), y `extraer` y `documentar` escriben ya `procedencia.traduccion`
—traductor y, si consta, año—. El año es de la traducción **solo si sale del mismo bloque
que el traductor** (la página, la obra declarada o el índice); el de otro bloque sigue siendo
el de la Obra. Lo ya publicado se restituye con
`npm run documentar -- --restituir-traduccion`, que lee la declaración de cada documento
versionado sin reescribirlo, recorre también las candidatas de `corpus/_revision/` (las
cuenta aparte) y es idempotente. Lista sin tocarla la Cita cuyo año publicado no casa con el
declarado junto al traductor, la que ya trae una traducción distinta y la que aparece en
páginas que declaran traducciones distintas. Una Cita cuyo único año era el de la traducción
pasa a procedencia «parcial», y es lo cierto. `npx tsx tools/auditoria.ts` da la cifra de
Citas con documento de Autor `otra` sin traducción (con desglose por Autor en `--json`).
El traductor de Gutenberg no se lee todavía.

Lo que no es la misma Cita se retira, siempre con su motivo: `--retirar` **mueve** el
fichero a `corpus/_revision/` (AD-2) y lo saca del censo. No borra nada, y el motivo va en
el mensaje del commit — git es el único almacén (AD-10). Sin motivo la orden se niega, con
código 2: una retirada sin motivo no es una retirada, es una desaparición. Y se niega con
código 1, sin mover nada, si la retirada deja otra Cita a más de tres saltos de la portada
—un Tema que cae bajo `MIN_CITAS_POR_TEMA`—, nombrándola con su Tema y su recuento (NFR-5,
Historia 26.8); para comprobarlo lee el Corpus entero, y un fichero ilegible también la niega.

**Retirar anota la forma** en `corpus/formas-vedadas.yml` (Historia 35.7), con un motivo derivado y
nunca tecleado: `cambio-de-clase` si el Autor de la Cita ya no es de dominio público —vive, o su plazo
corre: la Cita vuelve como atribuida con otro slug—, y `retirada` en lo demás. El parte lo dice; si
el registro no se deja leer, o no se puede anotar, no se retira nada (la Cita vuelve a su sitio). El
motivo tecleado sigue yendo solo al commit.

## Retirar un Autor

Un Autor que sale del Corpus se retira con su orden, **nunca con un `git mv` a mano**:

```
npx tsx tools/autor.ts retirar <slug> --motivo "por qué sale del Corpus"
```

**Descartar no basta, y por eso existe la orden.** El cruce por época cuenta como sembrado a
todo fichero de `corpus/autores/` —`slugsSembrados`, «sembrado gana a descartado»—, así que
un `epocas.ts --descartar` no surte efecto mientras la ficha siga ahí. El 2026-09-14 Fray Luis
de León y Tito Lucrecio Caro se descartaron y sus épocas los siguieron contando hasta mover
las fichas a mano.

La orden **mueve** la ficha a `corpus/_autores-retirados/` (AD-2): no borra, no sobrescribe
una ficha retirada con el mismo nombre, y devolverla es moverla de vuelta. **Se niega**, con
código 1 y sin mover nada, mientras algo del Corpus apunte al Autor, y lo dice todo a la vez:

- una Cita publicada suya —el build no tendría a quién atribuirla—;
- una candidata suya en `corpus/_revision/` —aprobarla publicaría una Cita sin Autor—;
- una Ficha de Obra suya, activa en `corpus/obras/` —una ficha cuyo Autor no existe rompe el
  build; se retira antes con `npm run obra -- retirar`— o retirada en `corpus/_obras-retiradas/`;
- un miembro de Colección, publicada o despublicada, o una fijación de `corpus/portada.json`,
  que sea Cita suya. Estos son slugs sueltos que pueden no resolver ya a ninguna Cita, así que
  se atribuyen por el prefijo **más largo** de la unión de Autores (activos y retirados) y
  Personajes (`dueñoPorPrefijo`, Historia 35.2): `seneca-el-viejo-…` no es de `seneca`, y
  `bruce-wayne-…` es del Personaje y no del Autor `bruce`. Una Cita que existe se juzga por el
  Autor que declara: la de un Personaje sin Autor no es de ninguno. Una portada ilegible también
  bloquea, porque no se puede afirmar que no apunte a él.

Sin `--motivo` sale con código 2. El motivo va en el mensaje, y de ahí al del commit (AD-10).

**Retirar no escribe el descarte por época.** El motivo de un descarte —por qué la Fuente no
da Citas suyas— no es el de una retirada. La salida busca al Autor en
`corpus/candidatos-por-epoca.yml` por su slug y por su `tituloEnFuente`, y dice si ya consta
descartado o da la orden exacta que falta:
`npx tsx tools/epocas.ts --descartar <slug-de-candidato> --motivo "…"`.

## Las fichas de Obra

Cada Obra con Citas publicadas tiene una **Ficha de Obra** en
`corpus/obras/{slug-del-dueño}--{slug-obra}.yml`, con `autor`, `titulo`, `formas` y, opcional,
`distintaDe` (Historias 22.1 y 22.2, AD-25). La identidad de la Obra es el par (dueño, forma
canónica de `normalizar`); el título es presentación. El nombre del fichero sale del título
**una sola vez**, al crear la ficha, sin la truncación de los documentos de Fuente, y no se
recalcula nunca: será la URL de la Página de Obra.

**La Obra tiene un solo dueño** (Historia 35.2, AD-25 v9.1): su Autor o un Personaje. La ficha de un
Personaje declara `personaje` (el dueño) y `personajes` —la lista de los Personajes de la Obra, sin
repetidos, que **incluye** al dueño— y `autor` solo si se sabe, como dato informativo que no cambia el
dueño ni el nombre; la de un Autor declara `autor` y no lleva ni `personaje` ni `personajes`. Lo
deciden solo `dueñoDeFicha` (el Personaje si lo declara, si no el Autor) y `dueñoDeCita` (el Autor si
lo declara, si no el Personaje) de `src/lib/obras.ts`. Una Cita resuelve su ficha **en dos pasos**
(`fichasDeCita`): primero las que nombran a su Autor —como dueño o como `autor` informativo— y reclaman
su forma; si ninguna, las de Personaje cuyo `personajes` incluye el suyo. Dos candidatas en el mismo
paso rompen el build nombrando la Cita y las dos fichas, y dos fichas de Personaje con la misma forma
lo rompen nombrándolas. Crear una ficha le da el dueño de la Cita (`personaje` y `personajes: [p]` si
no tiene Autor); `titular`, `separar`, `reunir` y `retirar` conservan `personaje` y `personajes`, y
`reunir` se niega entre dueños distintos. `esObraIndexable` recibe el recuento del dueño: las Citas
del Autor o, para la de un Personaje, las que declaran ese Personaje. La ruta no cambia
(`rutaDeObra`, por los dos segmentos del nombre), así que saberse después el Autor no mueve la URL.
Desde la Historia 35.4 una ficha de Personaje que resuelve Citas publicadas tiene su Página de Obra,
con la Cabecera «de {Personaje}» («Los Personajes», arriba); sin Citas publicadas, avisa como
cualquier ficha. Una Cita atribuida no tiene posición
en el orden del libro aunque su Obra tenga documento (`posicionesDeCitas` la omite): va al final, por
slug.

```
npm run obra -- sembrar                                      # crea las que falten. Idempotente.
npm run obra -- retirar <nombre-de-ficha> --motivo "…"       # la mueve a corpus/_obras-retiradas/
```

**Nadie escribe ni borra fichas a mano.** En `tools/lib/obras.ts` una sola función decide
qué ficha hace falta, en solo lectura (`resolverFichaDeObra`), y una sola la escribe
(`aplicarFichaDeObra`). `revisar` al aprobar, el alta y `documentar` cuando cambia la obra
**resuelven antes** de publicar la Cita —una colisión deja la Cita sin publicar, también en
el alta en seco— y **escriben la ficha después** de que la Cita esté escrita; `documentar` la
mete en su vuelta atrás. Busca la forma entre las activas y las retiradas, restaura la
retirada en vez de crear otra (salvo que una activa ya reclame alguna de sus formas), nunca
sobrescribe y se niega ante una colisión de nombre. Una obra cuya forma canónica es vacía
—«…»— no necesita ficha. Escribir una candidata en `_revision/` no crea ficha. El título de una ficha nueva es la grafía literal que más Citas usan (empate: la
primera alfabética), la regla `grafiaPorOmision` de `src/lib/obras.ts`.

**La excepción es `nota`** (Historia 22.6), el único campo de la ficha que se edita a mano y
solo lo escribe Héctor: una línea de 1 a `MAX_CARACTERES_NOTA_DE_OBRA` (160, en
`src/lib/umbrales.ts`) puntos de código tras recortar, sin saltos de línea, que la Página de
Obra pinta al pie de su página 1. Ninguna orden la rellena —ni `sembrar` ni la aprobación—, y
las que reescriben o mueven una ficha (`titular`, `separar`, `retirar`) la conservan. `reunir`
conserva la de la destino y **no hereda** la de la absorbida: se queda en
`corpus/_obras-retiradas/` y el parte lo dice.

El build (`integraciones/obras.ts`) **rompe** por una Obra publicada sin ficha —con la orden
que la crea—, por una forma reclamada por dos fichas, por un nombre sin forma de slug o
repetido (`.yml` y `.yaml`, o anidado), por un nombre cuyo prefijo no es su `autor` y por un
`autor` que no existe; una ficha sin Citas publicadas **avisa** y no rompe.
Retirar se niega, con código 1 y sin mover nada, mientras una Cita publicada o una candidata
la resuelva —una candidata ilegible también bloquea—; sin nombre o con el motivo ausente o en
blanco sale con 2. Cuando `documentar` deja sin Citas la ficha de la obra anterior, lo dice y
da la orden de retirarla.

`sembrar` informa además de los grupos de grafías equivalentes y de los pares en que una
forma es prefijo de otra del mismo Autor.

**Los casi duplicados dentro de una Obra** (Historia 29.4) se miran con un parte:

```
npm run obra -- casi-duplicados [<ficha>...] [--json]   # NO escribe nada
```

Recorre cada par de Citas publicadas de cada Obra (o de las fichas nombradas) y señala las
**repetidas**, las **contenidas** —se dice cuál está dentro de cuál— y las **casi iguales** —con la
palabra que cambia, si es una—, con `parecidoEntre`; entre Obras distintas no mira. Cierra
recordando las tres decisiones —retirar una (`npm run documentar -- --retirar`), conservar las dos,
restituir el literal (`npm run documentar -- <slug> <documento> --texto`)— y **las toma una
persona**: la orden no retira, corrige, conserva ni guarda excepciones. Una ficha nombrada que no
existe o un Corpus ilegible salen con 1, sin parte; una nombrada sin Citas publicadas sale en el
parte como «sin Citas publicadas; no se recorre»; una bandera desconocida o repetida, con 2.

**`ediciones`** (Historia 22.9) es el otro campo que decide Héctor, y **no se escribe a mano**:
lo escriben sus dos órdenes, que lo validan con el esquema del build.

```
npm run obra -- edicion <ficha> <tienda> <impresa|electronica> <url> [--descripcion "<texto>"]
npm run obra -- quitar-edicion <ficha> <n>     # n: la posición, como la numera el parte de `edicion`
```

Corregir una edición es quitarla y volver a declararla. Sin ediciones el campo se omite —nunca
`ediciones: []`—. Las órdenes que reescriben o mueven una ficha (`titular`, `separar`, el
ajuste del título de `documentar`/`restituir-grafia`, `retirar`) las conservan; `reunir`
conserva las de la destino, no hereda las de la absorbida y lo dice. Cómo se encienden y qué
exige cada edición: «Encender la afiliación de libros».

**`wikidata`** (Historia 32.1, AD-31) es el tercer campo que decide Héctor, y tampoco se escribe
a mano: `wikidata: {entidad, revision}` lo escribe solo `npm run obra -- wikidata <ficha>
corpus/wikidata/<Q>--r<N>.json`, que se niega con 1 —nada escrito— si el autor (P50) de esa
revisión no concuerda con el `nombre` del Autor de la ficha por `esElMismoAutor` o no se puede
cotejar (falta el P50, la revisión vigente de la persona o su etiqueta en español), si otra ficha
activa ya declara esa entidad —una entidad es una sola Obra— y si `vigentes.yml` trae una vigente
sin su documento, que rompe el build aunque ninguna ficha esté atada. La revisión se versiona antes, por
`oldid`, con `npx tsx tools/recuperar.ts "https://www.wikidata.org/w/index.php?title=<Q>&oldid=<N>"`:
la entidad y la fecha las declara Wikidata por su API, se guarda el JSON entero de esa revisión
en `corpus/wikidata/{Q}--r{N}.json` (CC0, nunca sobrescrito) y se recuperan las entidades a las
que remite —autor, género P136, lengua P407— que falten en `corpus/wikidata/vigentes.yml`, que
**solo se amplía**; cambiar una vigente es `npm run obra -- wikidata-vigente <Q> <N>`, que no
descarga (si falta el documento, da la orden `recuperar` exacta), repite antes el cotejo del
autor de cada ficha atada con la revisión nueva y se niega si alguna dejaría de concordar o si
otra vigente no tiene su documento, y dice cuántas Obras remiten a ella. Wikidata no es una Fuente de `FUENTES`: el cotejo de Citas, las posiciones y `extraer` no
leen `corpus/wikidata/`. El build repite las comprobaciones desde el cargador `fichasTecnicas` de
`src/content.config.ts`, la **segunda excepción** a que `src/` no importe de `tools/lib/` (la
primera es el de posiciones) —también que dos fichas activas no declaren la misma entidad—, y
rompe nombrando la ficha o `vigentes.yml`.

**La línea de Ficha técnica** (Historia 32.2, UX-DR126) es lo único que se pinta de Wikidata: en
la página 1 de la Obra atada, dentro de la Cabecera tras «de {Autor} · {año}»,
«Novela · 1605 · Escrita en español · Traducción de X · Datos: Wikidata, CC0» —solo las partes que
constan; sin género, año ni lengua no hay línea ni hueco, y el traductor solo no basta—. El texto
lo compone `partesDeFichaTecnica` de `src/lib/atribucion.ts`; la Ficha técnica llega del cargador
a `colgarObras` por parámetro (`obra.fichaTecnica`, `getCollection('fichasTecnicas')` solo si
alguna ficha declara `wikidata`); el traductor es el de `traductorDeLaEdicionQueEncabeza` de
`src/lib/obras.ts` —la Fuente con más Citas, si **todas** las suyas declaran el mismo—, nunca de
la entidad; y el enlace, el permanente de la revisión (`enlacePermanenteDeWikidata`), en la misma
pestaña y sin zona. `src/components/FichaTecnica.astro` va con atributos `style` y sin `<style>`
(como `Sostener.astro`), bajo `data-pagefind-ignore="all"` y fuera del JSON-LD. El build **avisa**
«Ficha técnica con año discrepante» cuando el año de Wikidata no es el de la Obra, y no corrige
ninguno. La Página de Obra se fecha y se avisa por su documento `corpus/wikidata/{Q}--r{N}.json`
y, de `vigentes.yml`, solo por las claves de las entidades que pinta (género y lengua; el autor
no), y `wikidata` está en `CAMPOS_QUE_PINTA`; `corpus/wikidata/` es la familia de fichero
`wikidata`, que no avisa la portada. Las órdenes que reescriben una ficha lo conservan; `reunir` no hereda el de la
absorbida y lo dice. **Ningún agente ata una entidad ni recupera de Wikidata sobre el Corpus
real**, y la Pregunta 12 del PRD —si una antología de un compilador («Granos de oro») es Obra del
Autor— sigue abierta: hasta que Héctor responda, nadie ata entidad a esas Obras.

**`incipit`** (Historia 32.3, AD-30) es el cuarto campo que decide Héctor: cómo empieza la Obra,
`incipit: {documento, desde}`, y **lo escribe solo su orden**, nunca a mano ni un agente:

```
npm run obra -- incipit <ficha> corpus/fuentes/<documento>.txt "<desde>"
```

Se niega con 1, sin escribir, si la ficha no existe; si el documento no es un `.txt` de
`corpus/fuentes/`, falta, no se deja analizar o es una biografía; si no es de esa Obra (no está en
la unión de `documentosDeCita` de sus Citas publicadas); si su forma de líneas es `indeterminada`;
si `desde` —colapsado— no se localiza; si la Obra tiene derechos vigentes (Historia 35.9, AD-30 v9.1:
`derechosDeLaObra`, decidido primero por `ofreceIncipit` con su motivo `derechos-vigentes`, antes
de mirar el documento); si la Fuente de su cabecera no es de `FUENTES`, no permite
reutilizar o es mutable, o su `url:` no es `http(s)` (va tal cual al `href`); si el nombre del
documento designa en `corpus/fuentes/` otro fichero que el tecleado (la ficha guarda solo el
nombre); o si la ficha ya declara ese mismo incipit. Con 2, la forma (otra cantidad de argumentos,
una bandera desconocida, `desde` en blanco o con caracteres de control). Si `desde` aparece más de
una vez en el documento, declara y avisa: el incipit se ancla en la primera aparición, y quien
declara elige un `desde` que no se repita. `desde` no se comprueba como comienzo de frase: empieza
donde quien declara dice. Nunca se infiere del
orden del libro ni del primer documento. El build lo repite desde el cargador `incipits` de
`src/content.config.ts`, que solo cablea `tools/lib/posiciones.ts` (`leerIncipitsDelCorpus`): lee
solo los documentos que las fichas declaran y **rompe** con «Regla incumplida» nombrando la ficha si
el documento falta, no se deja analizar o es biografía, si su forma es `indeterminada`, si `desde`
ya no se localiza o si la Fuente o el `url:` de su cabecera no valen (lo mismo que la orden); no repite el casado, para que retirar la última Cita de ese documento no rompa la
construcción siguiente. Desde la 35.9 el cargador no ofrece el incipit de una Obra con derechos
vigentes, y `integraciones/obras.ts` **rompe** ante la ficha con derechos vigentes que lo declare,
nombrándola (`fallosDeIncipitConDerechos`): son las tres puertas del veto. El corte es de
`incipitDe` de `tools/lib/pasaje.ts` y **solo en fin de frase o de verso**: unidades enteras mientras quepan en `MAX_CARACTERES_DEL_INCIPIT`, parado antes
del pie de licencia de Wikisource; si se ofrece lo decide solo `ofreceIncipit` (sin tope, no; si la
primera frase o el primer verso no cabe, no). La página 1 de la Obra lo pinta en
`src/components/ComoEmpieza.astro` —el `Desplegable.astro` «Cómo empieza», cerrado, entre la
Cabecera y el listado, en Inter y con la Fuente enlazada debajo—, con atributos `style` y sin
`<style>`, bajo `data-pagefind-ignore="all"` y fuera del JSON-LD; las 2+ no. Con el Corpus real
(ninguna ficha con incipit) lo único que cambia en `dist/` es la hoja de la Página de Obra, que gana
las reglas de `Desplegable.astro` porque Astro la emite por el grafo de importaciones. `incipit`
está en `CAMPOS_QUE_PINTA` de la Página de Obra y nada más; las órdenes que reescriben una ficha lo
conservan, y `reunir` no hereda el de la absorbida y lo dice. **`MAX_CARACTERES_DEL_INCIPIT`** (nace
`undefined`: ninguna página lo enseña) y **`DESPLIEGUE_DEL_INCIPIT`** (la jornada del primer día en
vivo con un incipit a la vista, con su corte de la serie `continuacion-de-obra` en
`CORTES_DE_SERIE_DECLARADOS`) son de Héctor, en `src/lib/umbrales.ts`: ningún agente les da valor.
El commit que dé valor a `MAX_CARACTERES_DEL_INCIPIT` corre antes, en local, el barrido del
desplegable con el incipit puesto —`npx playwright test tests/e2e/incipit.spec.ts
--project=escritorio`: axe cerrado y abierto, el teclado y los 320 px—, igual que el encendido de
un Modelo corre `ingreso-accesible.spec.ts`: el CI no corre las pruebas de punta a punta, y con el
tope en `undefined` ninguna otra prueba ve el desplegable en el sitio. Si sale en rojo, no se da el
valor. Y como el corte en frase es por signo —`.`, `?`, `!` o `…` ante espacio—, ese día se mira el
incipit que la orden enseña en su parte: una abreviatura («D. Ventura») o una raya tras el punto
cortan o alargan la frase.

### Una obra, un nombre (Historia 22.2)

```
npm run obra -- restituir-grafia <slug-de-cita>          # iguala la obra de una Cita del censo a la de su documento
npm run obra -- reunir <ficha-destino> <ficha-absorbida>  # una sola Obra: une formas, retira la absorbida
npm run obra -- separar <ficha> <ficha-otra>             # dos Obras distintas: distintaDe en las dos
npm run obra -- titular <ficha> "<grafía>"               # elige el título entre las grafías publicadas
```

**Literal** es una grafía de `procedencia.obra` igual —colapsando espacios y nada más— a la
`obra:` de la cabecera de **su** documento (`documentosDeCita`; con varias páginas basta una).
Una Cita sin documento no es literal. El build **rompe** cuando una Obra (Autor, forma) se
publica con dos o más grafías y alguna no es literal, nombrando los ficheros, las grafías, la
forma y la orden: `restituir-grafia` si hay un documento versionado de esa Obra, `documentar`
si no. **Avisa** de dos formas del mismo Autor en fichas distintas cuando una es prefijo de
palabra de la otra —se calla con `separar` (`distintaDe`) o reuniendo— y de un `titulo` que
ya no declara ninguna Cita publicada (la grafía efectiva pasa a ser la de `grafiaPorOmision`).

De las cuatro órdenes, **solo `restituir-grafia` reescribe una Procedencia**, y fuera de ellas
solo lo hace `documentar`. Lo hace solo sobre una Cita **del censo**, solo para igualarla a la
cabecera de un documento versionado del mismo Autor (cotejado como en `documentar`) con la
misma forma, **sin sacarla del censo**, y pone al día el `titulo` de la ficha en el mismo gesto
si deja de sostenerse. La puerta solo la sugiere cuando se dan esas condiciones; si no, sugiere
`documentar`. `reunir` no mueve ninguna Cita ni ningún documento,
se niega entre Autores distintos y avisa siempre de que la URL de la absorbida dará 404 cuando
las Obras tengan página. `titular` solo admite una grafía que declare alguna Cita publicada de
la Obra, tal cual. `documentar` y `documentar --retirar` también ponen al día el `titulo` en
el mismo gesto si deja de sostenerse. Un `distintaDe` que ya no nombra la forma de ninguna
ficha activa del Autor avisa como declaración rancia. Códigos: 2 es la forma de la invocación, 1 lo que dice.

**Reunir o separar no lo decide la orden ni ningún agente: lo decide Héctor.** Las reuniones
conocidas están propuestas, con sus datos y la orden exacta, en
`_bmad-output/implementation-artifacts/propuesta-reuniones-de-obra.md`.

### La obra se llama igual en todas partes (Historia 22.3)

Toda superficie nombra la obra con el **título de su Obra resuelta** (`cita.obra.titulo`), que
`src/lib/obras.ts` deriva con `resolverObras` y `src/lib/publicado.ts` cuelga en cada Cita:
la Atribución, lo copiado, el JSON-LD, la Tarjeta Social, la Imagen de Cita, la Imagen del Kit,
la Pieza, desde la 24.3, la Tarjeta de Cita de los listados de Tema, Colección y Autor y, desde
la 24.4, la Tarjeta de Obra bajo la Cita, que lleva el año **de la Obra** y no el de la Cita.
**Fuera de `src/lib/obras.ts` y `src/lib/admision.ts`, nada de `src/` ni de `public/islas/` lee
`procedencia.obra`**; lo fija una prueba de `tests/unit/obras.test.ts`.
El año que acompaña al título en la Atribución, lo copiado, la Imagen y la Tarjeta Social es el
de la Procedencia de **esa** Cita; la Tarjeta de Cita de los listados lleva el título sin año.
El `isPartOf` del JSON-LD describe la Obra y lleva el año de la Obra, y sin él va sin fecha.

Cada uso de `TarjetaDeCita.astro` declara su `atribucion`, un conjunto cerrado y sin valor por
omisión (Historia 24.3): `autor-y-obra` en Tema y Colección, `obra` en Autor, en Personaje (35.3) y
en «Más de {Autor}», y `ninguna` en el Listado de Obra y en «De la misma obra» —los dos bloques del pie de
la Página de Cita, que pinta `RutasDeSalida.astro` (24.6)—. Un uso nuevo se declara además en la
prueba de `tests/unit/tarjeta-de-cita.test.ts`.
Un valor fuera del conjunto —o ninguno—, o `autor-y-obra` sin el `autor` que declara la Cita,
detiene la construcción; una Cita sin Obra no lleva línea de Obra, y la Obra es texto, nunca un
segundo enlace.

El build **avisa** «Obra con años discrepantes» cuando las Citas de una misma ficha declaran
`procedencia.año` distintos, y nombra la ficha y los años. Significa que la Obra no tiene año:
se omite, nunca se elige uno ni se infiere, y el año de una traducción nunca cuenta. No rompe
y **todavía no se puede silenciar**. Decidir el año de la Obra —o corregir la Cita mal
fechada— queda para cuando la Obra tenga página.

### La Página de Obra (Historia 22.4)

Toda Obra con al menos una Cita publicada tiene página en `/obra/{slug-autor}/{slug-obra}/`
—los dos segmentos salen del nombre de su ficha partido por el primer `--` (`segmentosDeObra`),
y la ruta la compone `rutaDeObra` en `src/lib/superficies.ts`; `rutaDeLaObra` hace las dos cosas
desde una Obra resuelta—,
y el título de la Atribución enlaza a ella. **Existir no es indexarse** (FR-52): solo se
indexa con al menos `MIN_CITAS_OBRA_INDEXABLE` Citas y **menos** de
`MAX_PROPORCION_OBRA_DEL_AUTOR` de las de su Autor (los dos en `src/lib/umbrales.ts`; la regla,
`esObraIndexable` en `src/lib/obras.ts`). La que no se indexa es la misma página, sin marca,
con `noindex, follow`, fuera del sitemap y de Pagefind. **Nunca se declara en una ficha**: se
recalcula en cada build con el Corpus del día, y se corrige sola en los dos sentidos. Ante
duplicados se baja el tope; no se parchea una página.

`src/lib/superficies.ts` no calcula la lista: la recibe por `declararRutasIndexables` y, sin
ella, `caracterDe` **rompe** ante una Obra en vez de adivinar (`causaDelServicio` distingue
`forma` —páginas 2+— de `contenido`). Hay dos instancias de ese módulo y las dos la declaran
con la misma función: `Armazon.astro` en las páginas e `integraciones/indexables.ts` en la
configuración, que además escribe «N Obras publicadas, M indexables» y, en
`astro:build:done`, **rompe** si el sitemap, las páginas sin `noindex` y las que llevan
`data-pagefind-body` no son el mismo conjunto —y, desde la 23.9, si la marca de Obra del `<html>`
falta en una página 1 de Obra o trae un valor ajeno a `MARCAS_DE_OBRA`, contradice su `noindex`,
aparece en otra página o no va junto a la `vista-de-obra` de `data-vistas`—. Un script que pregunte `caracterDe` por una
ruta de Obra tiene que declarar antes la lista. Un slug de obra solo numérico rompe el build.

La vista de superficie (20.1) sale solo de la página 1 de una Obra **indexable**: «sí y solo
si producto». La vista de Obra (Historia 23.9) sale de la página 1 de **toda** Obra, con la marca
de su `noindex` en el `<html>`: la indexable emite las dos, la de superficie delante; la que no se
indexa, solo la de Obra, y con ella gana lectura y salidas detrás; las 2+, ninguna. SM-8 sigue
contando solo la de Cita y la de superficie. `npm run rastreo -- --registrar` juzga contra las rutas indexables y rechaza
una Obra con `noindex`; `npm run canal` acepta cualquier Obra publicada, porque una
publicación puede enlazarla. En el sitemap, la Obra lleva `lastmod` con el criterio de las
demás agregaciones, por campos (Historia 24.8): lo más reciente de su ficha, sus Citas, su Autor
y sus documentos de `corpus/fuentes/`.

Toda Página de Obra —indexable o no, y sus páginas 2+— declara su Tarjeta Social en
`/tarjeta/obra/{slug-autor}/{slug-obra}.png` (Historia 22.7): la de listado con el título en la
sans y «{n} citas de {Autor}, {año}», sin nota ni traductor. En `/buscar/`, el Autor del
resultado de Obra sale del metadato `data-pagefind-meta="autor"` del enlace de la Cabecera:
quitarlo o moverlo fuera de `data-pagefind-body` deja los resultados de Obra sin Autor.

**La página 1, en su orden (Historia 32.4, UX-DR124).** Cabecera (`h1`, «de {Autor} · {año}» y la
línea de Ficha técnica si la hay) → un solo contenedor `data-pagefind-ignore="all"` a
2 × `--unidad`, con los desplegables cerrados como hermanos directos —«Dónde leer esta obra» y,
si hay incipit, «Cómo empieza»— → `ul.listado` → Paginación → «Buscar en esta obra» → [sitio de
«Compartir en», 25.6, sin hueco] → Temas → «Cómo citar» (32.5), plegado en su propio contenedor a
5 × → la nota. «Cómo citar» va al pie y la distancia es de 2 × por la **decisión delegada por
Héctor el 2026-11-14**: con tres desplegables arriba la primera Tarjeta salía de la primera
pantalla de 360 × 640 (puerta de `tests/e2e/incipit.spec.ts`); asentarlo en `DESIGN.md` y
`EXPERIENCE.md` queda para Héctor con `bmad-ux`. El salto «Dónde leer esta obra ↓» de la 24.7 y su
ancla se retiraron: ningún enlace ni `id` es `donde-leer-esta-obra`. «Dónde leer esta obra»
(`DondeLeer.astro`) agrupa las ediciones en «Gratis» (`RotuloDeGrupo.astro`, un `<p>`, nunca un
encabezado: el `<summary>` no lo es) y tras cada línea dice lo tomado de ella con
`textoDeLoTomado` de `src/lib/atribucion.ts` —«De esta edición se tomó su cita.», «…se tomaron sus
{n} citas.», «…se tomaron {k} de sus {n} citas.»—, siempre en positivo: ninguna frase de las Citas
sin documento. Sin ninguna Cita con Fuente, solo «Ninguna de sus citas tiene todavía documento
cotejado.». SM-C4 —las salidas de la zona `listado` entre lecturas de la Página de Obra— se juzga
por ventanas desde `DESPLIEGUE_DE_LA_OBRA_COMO_DESTINO` (`src/lib/umbrales.ts`, `undefined`; le da
valor Héctor el día que llega en vivo), con el corte del incipit partiendo su serie.

**El orden del libro (Historia 24.1).** La Página de Obra lista sus Citas —en todas sus páginas
y en su `ItemList`— en el orden en que aparecen en sus documentos, no por slug, y no lo dice en
ninguna línea. Dónde cae cada Cita lo entrega la colección `posiciones` de `src/content.config.ts`,
cuyo cargador solo cablea `tools/lib/posiciones.ts`: los mismos lectores que el cotejo, el mismo
casado (`documentosDeCita`) y **el mismo localizador** (`localizar` de `tools/lib/cotejo.ts`, sobre
formas ya colapsadas, que `apareceEnDocumento` también usa). Da, por el `slug` del frontmatter,
`{documento, posicion}` de cada documento en que aparece el texto —y, desde la 31.1, su pasaje
cuando lo hay (abajo, «Lee el pasaje»)—, sin elegir; nada se escribe en `corpus/`. **Solo `ordenDelLibro` de `src/lib/obras.ts` ordena**, con las
posiciones por parámetro: primero la Fuente que más Citas sitúa, luego el documento —en el orden
del índice de la Fuente si está capturado (24.9, abajo); si no, en orden natural (`compararDocumentos`: trozos por `-`, arábigos y romanos canónicos por su valor, la
palabra antes que el número —«proemio» antes que «i»— y el nombre corto antes que sus páginas),
la posición y el slug; al final, por slug, las Citas sin Fuente o sin aparición (las del censo).
La página lo toma de `citasDeLasObras` de `src/lib/publicado.ts`. Ningún fichero de `src/`
importa de `tools/lib/`, salvo los cargadores de `content.config.ts`. **La Página de Obra depende
así también de `corpus/fuentes/`**, y desde la 24.8 la relación lo sabe: recuperar o retirar un
documento —que puede reordenar una Obra y pasar Citas de su página 1 a la `/2/`— mueve el
`lastmod` de esa Obra y la avisa, y desde la 31.2 también los de sus Páginas de Cita, que sacan de
esos documentos su pasaje (abajo, «Lee el pasaje»).

**El orden entre los documentos lo declara la Fuente (Historia 24.9).** Una Obra paginada cuyas
páginas se nombran por título (*Novelas ejemplares*: «la-gitanilla», «el-coloquio-de-los-perros»)
no se ordena bien por el nombre: se le captura el **índice de subpáginas** de la Fuente, con la
misma orden que recupera documentos y nunca a mano:

```
npx tsx tools/recuperar.ts --indice "<url de la página de la obra>" --ensayo   # qué ordenaría; no escribe
npx tsx tools/recuperar.ts --indice "<url de la página de la obra>"
```

Pide **una vez** la página de la obra ya pintada (`action=render`, que trae también el índice
transcluido del escaneo, como en *Recuerdos de provincia*), con las guardas de un documento, y
versiona en orden los títulos que enlaza en `corpus/fuentes/{fuente}--{obra}.indice.yml`, junto a
los documentos y aparte de ellos: no reescribe ninguno, no es `.txt` y ningún lector de documentos
—cotejo, `extraer`, posiciones— lo toma por uno. Lo único que se teclea es la dirección: la Obra es
la de los documentos versionados que el índice enlaza, casados por la `url` (o el `pedido`) de su
cabecera, y si son de varias Obras, la que se llama como la página; si no, se niega con 1. Ya
versionado sale con 0 sin pedir nada; otro índice para la misma Obra se niega con 1 (cambiarlo es
retirar antes el que hay). Solo Wikisource publica índices. Lo lleva a `src/` la colección
hermana `indices` (una sola entrada, `orden`, siempre presente), que también solo cablea
`tools/lib/posiciones.ts`, y `ordenDelLibro` lo recibe **por parámetro**, como las posiciones:
`compararEnElLibro` pone primero el documento de la propia página del índice, luego los que enlaza
en su orden y detrás, en orden natural, los que no enlaza (*Novelas ejemplares*: «la-senora-cornelia»
es de otra edición que la del índice de 1825 y va al final). **Sin índice rige el orden natural** de
`compararDocumentos`, con sus límites: los ordinales escritos («jornada-primera») y la cifra con
letra («10a») se leen como palabras, una palabra que es romano canónico («mi») como número, y el
final del libro —«epilogo», «notas»— va antes que «i»; no hay detector de desorden, y se corrigen
capturando el índice de esa Obra. El índice compone la Página de Obra como un documento suyo
(`relacionDeSuperficies`): capturarlo o cambiarlo la fecha y la avisa, y a ninguna Página de Cita.
Hoy lo tienen *Novelas ejemplares* (de «Novelas ejemplares (1825)»), *Vidas paralelas*,
*Recuerdos de provincia* y *Novelas y cuadros de la vida sur-americana*.

### El aviso, la serie y la congelación (Historia 22.8)

Qué compone qué página lo dice **una sola relación**, `relacionDeSuperficies` de
`tools/lib/cambios.ts` (AD-27): fecha el sitemap y, leída al revés, decide qué avisa
`tools/avisar.ts`. `corpus/obras/` se fecha con git y entra en el `git diff` del aviso, igual que
`src/lib/umbrales.ts`: un commit que solo congela o mueve un umbral compara las listas igual.

**Desde la 24.8 la relación va por campos**: cada superficie es una lista de componentes
(fichero, campos que pinta), con la familia de su ruta, y **un solo comparador**,
`cambiaronLosCampos`, decide si una transición de un fichero (antes → después) cambió esos campos.
Lo usan las dos lecturas: la fecha, sobre el historial por commit (`git log --raw` y un
`git cat-file --batch` en `integraciones/historial.ts`; los documentos no se leen, solo cuentan
como «cambió»), y el aviso, sobre `git diff --raw desde..hasta`. Una versión que no se deja
analizar cuenta como cambio de todo; un campo ausente es `undefined`; el orden de claves no cuenta.

- **Qué pinta cada superficie** está en `CAMPOS_QUE_PINTA`, una tabla con nombre por (familia de
  fichero → familia de ruta), y lo que ninguna afirma, en `CAMPOS_QUE_NO_FECHAN`: hoy
  `aptaParaPortada` y `estadoDerechos` (Cita), `tradicion` (Autor) y `distintaDe` (ficha). Las dos
  son listas explícitas, nunca «todos menos», y `tests/unit/fecha-de-cambio.test.ts` falla
  nombrando la clave de un esquema que no esté en ninguna: **un campo nuevo —el `ordenAlfabetico`
  de la 26.1— se clasifica en el mismo commit que lo añade**.
- **Página de Cita** = su fichero, su Autor (nombre y años, y desde la 30.3 el nombre derivado
  de «Cómo citar», `NOMBRE_EN_REFERENCIA`, de `nombre`, `ordenAlfabetico` y `ordenRevisado`), sus
  Temas (nombre), su ficha de Obra (título y, desde la 31.2, `formas`) y, desde la 31.2, **los
  documentos de su Obra** —la unión de `documentosDeCita` de sus Citas vivas, con su índice de
  subpáginas—, de los que sale su pasaje; una Cita sin Obra, solo los suyos. Nunca los ficheros de
  Citas hermanas: la Tarjeta de Obra, «Siguiente», «De la misma obra», «Más
  de», sus recuentos y el año del `isPartOf` son navegación (excepción de Héctor, FR-47). Una
  Cita nueva no refecha ninguna otra Página de Cita (recuperar una página nueva de su Obra sí), y un commit que solo toca `aptaParaPortada`
  no fecha nada y solo avisa la portada.
- **Autor, Tema y Colección** = su fichero, sus Citas, los Autores de esas Citas y **las fichas
  de Obra de esas Citas** (el título de la línea de Obra, 24.3). La semblanza y la biografía solo
  fechan la Página de Autor.
- **Página de Obra** = su ficha (`autor`, `titulo`, `formas`, `nota`, `ediciones`), sus Citas, su
  Autor y **sus documentos**: la unión de `documentosDeCita` de sus Citas sobre los nombres de
  `corpus/fuentes/`, más el documento de su `incipit` si lo declara (32.3), sea o no de sus Citas.
  `nota` y `ediciones` solo fechan la Página de Obra. **Desde la 35.9**, la Obra de un Autor con año
  de fallecimiento —no la de un Autor vivo ni la de un Personaje, que tienen derechos siempre— compone
  además `src/lib/umbrales.ts` (`FICHERO_DE_LOS_UMBRALES`, sin familia de fichero) con un solo campo
  derivado, su veredicto de derechos (`derechosEnLosUmbrales` de `tools/lib/cambios.ts`, con
  `derechosVigentes` sobre `PLAZO_DE_PROTECCION_AÑOS` y `AÑO_DE_REFERENCIA` de cada versión, leídas por
  `versionDeUmbrales`), y con ella las Páginas de Cita de sus atribuidas. Un commit que solo mueva una
  de las dos constantes fecha (`integraciones/historial.ts` lee el historial de ese fichero) y avisa
  (`tools/avisar.ts` lo toma como cambio del rango) **solo** las Obras cuyo veredicto cambia con el
  Corpus de hoy y esas Páginas de Cita: la portada no, porque el fichero no tiene familia. Una versión
  con plazo y sin año cuenta como cambio sin lanzar, y también una declaración que `versionDeUmbrales`
  no sabe leer —un decimal, un `as`, una expresión, una declaración en varias líneas; una comentada no
  cuenta—: nunca se lee en silencio como «sin valor». Que el fichero no exista es lo mismo que sus
  constantes sin valor: crearlo o borrarlo fecha lo mismo que darles o quitarles ese valor, y nada si
  no tienen ninguno. La regla de indexables (`reglaCambiada`) no cambia.
- **Lo que la relación todavía no compone**, y no conviene dar por exhaustivo (diferido en el spec
  de la 24.8): la Página de Obra pinta el nombre de los Temas de sus Citas y no compone sus
  ficheros de Tema —renombrar un Tema no la fecha ni la avisa; decidirlo es de Héctor—; el título
  efectivo de una Obra cuyo `titulo` ya no declara ninguna Cita sale de las grafías de sus Citas
  (`grafiaPorOmision`), y esas hermanas no componen la Página de Cita; y el chip de un Tema
  aparece o desaparece en las demás Páginas de Cita cuando una Cita lo cruza por su umbral de
  publicación, sin fecharlas; y las claves de `corpus/wikidata/vigentes.yml` que pinta una Obra
  atada (32.2) salen del documento de la revisión que su ficha declara **hoy**, así que los
  cambios de `vigentes.yml` anteriores a un cambio de revisión se juzgan con las entidades de la
  de hoy (el cambio de revisión, que reescribe `wikidata` de la ficha, sí fecha). Las biografías de `corpus/biografias/` no son familia porque cada
  documento es una revisión que no se reescribe: cambiar de biografía es cambiar el campo
  `biografia` del Autor.
- **Bajas.** Un fichero cuya última transición es un borrado —mover una Cita a
  `corpus/_revision/` o una ficha a `corpus/_obras-retiradas/` lo es— fecha con el instante de
  ese commit lo vivo que compondría: una Cita, su Autor, sus Temas, sus Colecciones (por
  `miembros`) y su Obra (por Autor y forma contra las fichas de hoy); una ficha, las Páginas de
  Cita y los listados de las Citas de hoy cuya forma reclamaba; un documento, su Obra. Nunca
  declara la página de sí misma. El aviso las encuentra en la relación de `--desde`. Solo hay
  bajas de esas tres familias: un Autor, un Tema o una Colección que salen no componen nada vivo
  (un Autor solo se retira sin nada que apunte a él, una Cita viva con un Tema que no existe rompe
  el build, y una Colección solo compone su propia página). Y una baja cuya última versión no se
  deja analizar no fecha nada —no se sabe qué componía—, aunque el aviso sí la encuentra.
- **Familias.** `tools/lib/avisar.ts` declara `FAMILIAS_DE_FICHERO` (`cita`, `autor`, `tema`,
  `coleccion`, `obra` y `documento` → `corpus/fuentes`; una sola tabla para el filtro del diff,
  el historial y el reconocimiento) y `FAMILIAS_DE_RUTA` (las cinco superficies; la familia de
  una ruta la pone su entrada en la relación). La portada se avisa con cualquier cambio del
  Corpus que no sea un documento, sin familia y sin fecha.

Qué movería un rango, sin desplegar ni enviar nada —`--ensayo` es obligatorio: sin él la orden
envía a IndexNow—:

```
npx tsx tools/avisar.ts --ensayo --desde <A> --hasta <B> [--sitemap <fichero>]
```

Imprime, por familia de ruta, cuántas superficies **cambian de fecha** (la lectura de fechas
sobre `git log --raw A..B`, el Corpus de `B` y las bajas del rango) y cuántas **se avisarían**,
más la portada aparte, y lo que tardó la lectura del historial del rango. «Cambian de fecha»
cuenta toda superficie de la relación —también las Obras `noindex`, que el sitemap no publica—
y ve cada commit intermedio: un cambio que el propio rango deshace cambia de fecha y no se
avisa, porque el aviso compara solo `A` y `B` —también cuando `A` y `B` no difieren en nada—.
Si no puede leer el rango, el ensayo no imprime «ningún cambio» y sale con **1**; la orden sin
`--ensayo` no tumba el despliegue que la llama, sale con 0 y avisa solo la portada. El Corpus de después es el árbol si `B` es su
commit y `corpus/` está limpio —sin una siembra a medias—, o una copia de `B`; `corpus/fuentes`
se lista con `git ls-tree` y nunca se extrae. Sin `--sitemap` pide el sitemap publicado para
saber qué Obras se indexan.

Para el aviso, el estado de una Obra es uno: **indexable o no**, y desde la 35.3b el aviso trata
igual a toda superficie `indexablePorContenido` —la Obra y el Personaje, por `dependeDelContenido` de
`src/lib/superficies.ts`—: lo que sigue de la Obra vale para el Personaje, cuya lista de antes sale de
`personajesIndexablesEnDisco` sobre la misma copia, y un cambio de `MIN_CITAS_POR_PERSONAJE` en el
rango se dice como el de los umbrales de la Obra. Una Obra tocada se avisa si
es indexable después —lo dice el sitemap desplegado, `{SITIO}/sitemap-0.xml`, o
`--sitemap <fichero>`— o si lo era antes; una hermana, solo si entra o sale de la lista
indexable. La lista de antes sale de `obrasDelCorpusEnDisco` sobre una copia temporal del
Corpus de `--desde`, con la congelación que regía en `--desde` (leída de su `umbrales.ts`) y
los umbrales de hoy —si el rango los cambió, se dice—. Sin una de las dos listas no se avisa
ninguna hermana, y lo que no se pudo decidir se nombra.

**La congelación** es `CONGELACION_DE_OBRAS` en `src/lib/umbrales.ts`, y el repositorio la
tiene en `undefined`. Mientras rija, una Obra se indexa si cumple FR-52 **y** su ficha está
en la lista: ninguna entra, las que dejan de cumplir salen; un nombre de la lista que ya no es
ninguna ficha activa avisa en el build. La aplica `obrasIndexables` en las dos instancias; la
consulta `congelacionVigente()` (`src/lib/obras.ts`) —el rastreo, y la usarán la 22.9 y las
Piezas—. Nunca se lee de la serie. **Congelar o levantar lo decide Héctor**, con su orden y un
commit — ningún agente congela:

```
npm run obra -- congelar     # reescribe solo ese bloque con la jornada y la lista indexable de hoy
npm run obra -- levantar     # lo devuelve a undefined
```

Ninguna hace commit; las dos se niegan con 1 y sin escribir si no hay nada que hacer
—también `congelar` cuando hoy no se indexa ninguna Obra—.

### La Tarjeta de Obra (Historia 24.4)

Tras las acciones —Copiar, Imagen y compartir— y antes de las Rutas de salida (Historia 30.1:
nada se intercala entre la Atribución, con su Línea de la Fuente, y Copiar), la Página de
Cita dice de qué Obra sale: `src/components/TarjetaDeObra.astro`, con el rótulo «De la obra»,
el título de la ficha sin enlace, «{dueño} · {año} · {n} citas» —el dueño de la Obra (`obra.dueño`):
su Autor o, desde la 35.4, su Personaje; la prop es `dueño` y la construcción se para si no es el de la
Obra— y una o dos Filas de bloque:
«Siguiente…» cuando hay a dónde ir (24.5) y, siempre, la de la página 1 de la Obra —se indexe o
no, esté congelada o no—. **Solo en `src/pages/cita/[slug].astro`**:
no va dentro de `BloqueDeCita.astro` porque ese bloque lo comparten la portada y el 404, que no
la llevan (la portada la recibe en la 28.2, y la Cita del Día nace en el orden de la 30.1). Sin
Obra no pinta nada, ni rótulo ni hueco, y las Rutas de salida siguen a compartir.

- `nivel` (2 | 3) es obligatorio y sin valor por omisión: la Página de Cita pasa `2`; la portada
  pasará `3`. `Rotulo.astro` admite `nivel`, por omisión `2`.
- Lo que dice lo compone `contenidoDeTarjetaDeObra` de `src/lib/atribucion.ts`, con el año y el
  recuento de la Obra resuelta: el componente no cuenta nada. La fila dice «Ver la obra y dónde
  leerla» si `edicionCotejada` —alguna Cita de la clase de siempre de la Obra tiene Fuente; desde la
  35.9 la de una atribuida no cuenta— y «Ver la obra» si no; las `ediciones` de la ficha y la
  afiliación no cuentan, y la tarjeta sale idéntica con el Modelo encendido o apagado. Por eso la
  Obra con derechos vigentes (Historia 35.9, FR-70), que vende sus ediciones solas, dice «Ver la
  obra ›» aunque su página diga dónde conseguirla (decisión de Héctor del 2026-11-06). No aloja
  ningún Modelo (sin `data-ingreso`) ni lleva guion.
- La fila es `src/components/FilaDeBloque.astro`, escrita una vez con el trato de la Lista de
  Obras y que reutilizarán «Siguiente» (24.5), los cierres (24.6), los Directorios y la portada:
  `zona` obligatoria del vocabulario (aquí `tarjeta-de-obra`, en el `<li>`) y el glifo de avance
  **«›» (U+203A)** con `avance`, en un `span` `aria-hidden`. **Nunca «→» (U+2192)**: no está en
  el subconjunto `latin` de Inter ni de Source Serif 4, y la puerta de cobertura tipográfica para
  el build en todas las Páginas de Cita (decisión de Héctor, v8.3).
- Fuera de Pagefind con `data-pagefind-ignore="all"`, no con el atributo a secas: la tarjeta
  nombra el título y el Autor, que el índice no debe recoger desde cada Página de Cita.
- Pinta el año, el recuento y si hay edición cotejada, que dependen de las Citas hermanas: es
  navegación, y por excepción de Héctor no fecha ni avisa (`tools/lib/cambios.ts`, 24.8).
- **«Siguiente…» (Historia 24.5)** es la primera fila, antes que «Ver la obra» en el marcado y
  en la tabulación. En una Obra de dos Citas o más, «Siguiente cita de esta obra» lleva a la que
  sigue en el orden del libro (`citasDeLasObras`), y de la última a la primera; en una Obra de
  una Cita, «Siguiente cita sobre {tema}» lleva a la primera Cita de **otro Autor** que le sigue,
  con vuelta, en el listado de `citasDeTema` de su **primer Tema publicado**; sin ese Tema o sin
  otro Autor en él, no hay fila (no se mira un segundo Tema). Lo decide solo `siguienteCita` de
  `src/lib/publicado.ts`, pura, y lo dice `textoDeSiguiente` de `src/lib/atribucion.ts`, con
  `temaEnFrase` como única regla de la minúscula del Tema tras «sobre». La prop `siguiente` de
  `TarjetaDeObra.astro` es **obligatoria y sin `?`** (`SiguienteCita | undefined`): cada uso
  declara si la hay. **Las dos detienen la construcción ante un uso roto**: `siguienteCita` lanza,
  nombrando la Cita y su ficha o su Tema, si el grupo de su Obra o el listado de su Tema no la
  contienen —así que quien la llame fuera de la Página de Cita (la portada, 28.2) le pasa los
  mapas de `citasDeLasObras` y `citasDeTema`, nunca unos suyos—, y la tarjeta rompe si
  `siguiente` lleva a la propia Cita, «de esta obra» a otro libro, o llega sin Obra. Zona
  `siguiente`, en el `<li>`; sin guion ni almacenamiento del visitante,
  y no depende de la jornada, la indexabilidad, la congelación ni la afiliación. Es navegación:
  no fecha ni avisa, como el resto de la tarjeta.

### La Fila de acciones y la medida de la Cita (Historia 30.2)

Copiar e Imagen van dentro de
`src/components/FilaDeAcciones.astro` —un `div.fila-de-acciones` con `<slot />`, sin `data-zona`
ni `data-sin-zona` porque no tiene enlaces, y sin guion—: en fila desde 600 px, apilados por
debajo; «Compartir en» queda fuera, detrás. La reutilizará la 28.2 en la Cita del Día. Dentro de
la fila la `.isla` de Copiar es `display: contents` para que su respaldo baje tras Imagen sin
tocar marcado ni guion, así que **una prueba que mida Copiar mide `button.copiar`, no su isla**,
que no tiene caja. Y la medida de la Cita (`--medida-cita`, 34ch) está en `.texto` de
`BloqueDeCita.astro`, no en `.bloque`: el `ch` se resuelve en el cuerpo del tramo; la Atribución
(`figcaption`) y la Línea de la Fuente van en `--medida-prosa`. Con el campo de copia manual a
la vista —el guion lo enfoca al fallar el portapapeles—, el Tabulador va de Copiar al campo y de
ahí a Imagen: es el orden del marcado, aunque el campo se pinte bajo la fila. Dentro de la fila
`button.copiar` reserva el ancho de su rótulo (una copia invisible de su `aria-label` en
`::after`, en la misma celda que la etiqueta), para que «Copiado.» no lo encoja y corra Imagen.
La fila no es autosuficiente: estas reglas, y el `flex-basis` de Imagen, viven con contexto
(`:global(.fila-de-acciones) > .isla …`) en `CopiarCita.astro` e `ImagenDeCita.astro`, así que
la 28.2 las hereda solo con esas dos islas, y otra acción que entre en la fila trae las suyas.

### Cómo citar (Historia 30.3)

Tras la Tarjeta de Obra —o tras «Compartir en», sin Obra— y antes de las Rutas de salida, la
Página de Cita lleva **un solo bloque** de desplegables, `<div class="desplegables"
data-pagefind-ignore="all">` en `src/pages/cita/[slug].astro`, a 4 × unidad de lo de arriba: la
palanca de SM-C5 es un diff de ese sitio. Contiene el Desplegable «Cómo citar»
(`Desplegable.astro`, la primitiva de la 34.0, que no se copia ni se cambia) y, el último, «Inserta
esta cita» (30.4); delante, «Lee el pasaje» (31.2, abajo), solo si la Cita lo tiene y sin hueco si
no. Desde la 30.4 el bloque se pinta en toda Página de Cita. Sin `data-zona` —el único enlace es el
de salida a la edición, en el pasaje: la canónica es texto— y fuera del JSON-LD.

- **La composición es solo de `src/lib/atribucion.ts`** (AD-28): `referenciaDeCita` (segmentos,
  con la Obra en cursiva y un segmento vacío para la fecha), `referenciasDeCita`,
  `nombreEnReferencia` y `partesDelNombre`, `citaTieneComoCitar` (toda Cita salvo la atribuida,
  `!esAtribuida`, Historia 35.4: la atribuida no lleva «Cómo citar» ni pasaje —`ofrecePasaje` lo niega
  primero, con el motivo `atribuida`—, y de los desplegables solo «Inserta esta cita»),
  `fechaDeConsulta` y `MARCADOR_DE_FECHA_DE_CONSULTA`. Las formas literales de
  APA, MLA y Chicago son un supuesto que revisa Héctor, fijado por la tabla de
  `tests/unit/atribucion.test.ts`. Lo que no consta se omite; nada lee `procedencia.obra`.
- `src/components/ComoCitar.astro` pinta las Referencias **ya compuestas** y no sabe si son de
  Cita o de Obra (la 32.5 lo reutiliza). Cada estilo: rótulo, Referencia en una línea de marcado
  (`textContent` es lo que se copia), la línea «Sin fecha de consulta: añade la de hoy.» y el
  botón «Copiar APA/MLA/Chicago» `hidden`; una región `role="status"` dentro del bloque.
- **La fecha de consulta es del visitante.** El build deja el marcador vacío y ninguna jornada; la
  isla de Copiar (`CopiarCita.astro`, la única de copiar de la página, con el guion idéntico en toda
  Página de Cita) espera a `DOMContentLoaded`, escribe `fechaDeConsulta(estilo, new Date())` —que
  viaja por su texto, como `anunciar`—, quita las líneas «Sin fecha…», enseña los botones y marca
  el bloque (`data-listo`) para que dos copias del guion no lo repitan. Sin JavaScript se lee y se
  selecciona sin fecha, y los botones no se ven. Si el portapapeles rechaza, ni «Copiado.» ni
  error. Sin evento de medición: copiar una Referencia entra en el vocabulario con la 30.5.
- **Revisar una clave fecha y avisa las Páginas de Cita del Autor** (AD-27): el nombre se invierte
  («Martí, J.») solo con `ordenRevisado` y una clave que es palabra del `nombre`, así que
  `CAMPOS_QUE_PINTA.autor.cita` cuenta el campo derivado `NOMBRE_EN_REFERENCIA` de
  `tools/lib/cambios.ts`, con la misma `nombreEnReferencia`. `ordenRevisado` ya no está en
  `CAMPOS_QUE_NO_FECHAN`; un lote de `proponer-claves` sin revisar sigue moviendo solo `/autores` y
  `/obras`. El `Autor` de `publicado.ts` lleva desde la 30.3 `ordenRevisado`.
- Pendiente al fundir la Épica 29: el texto de la Referencia pasa por `enUnaLinea` de
  `src/lib/verso.ts` (« / » entre versos); hasta entonces va `cita.texto` tal cual (AD-29: nadie
  escribe su unión de versos).

### Cómo citar la Obra (Historia 32.5)

La página 1 de toda Obra —se indexe o no— lleva su «Cómo citar»: un desplegable **al pie**, tras
los Temas (o «Buscar en esta obra», sin ellos) y antes de la nota, en su propio contenedor
`data-pagefind-ignore="all"` a 5 × `--unidad` (decisión 1b, delegada por Héctor el 2026-11-14, en
la 32.4: arriba echaba de la primera pantalla la primera Tarjeta). Las 2+ no lo llevan. Lo pregunta
`obraTieneComoCitar` (`src/lib/obras.ts`): toda Obra salvo la que tiene derechos vigentes —desde
la 35.9, `!obra.derechosVigentes`, que cubre también la de todo Personaje—, porque una Referencia sin
edición identificable no sirve a quien cita (FR-65, FR-70).

- Lo compone `referenciaDeObra`/`referenciasDeObra` de `src/lib/atribucion.ts`, hermanas de
  `referenciaDeCita`: Autor (`nombreEnReferencia`), título de la ficha, año de la Obra, la edición
  que encabeza y su traductor —solo de `edicionQueEncabeza` de `src/lib/obras.ts`, la misma regla
  que el traductor de la Ficha técnica—, marca y canónica de la página 1. **Nunca de la Ficha
  técnica** ni de otra Cita. Lo pinta `ComoCitar.astro` tal cual.
- **La Página de Obra tiene isla de copiar**: `src/islands/CopiarReferencia.astro`, un `<script>`
  empaquetado (no en línea) en la lista cerrada como `copiar-referencia`, con su tope medido
  (`MAX_BYTES_GUION_DE_COPIAR_REFERENCIA`). Pone la fecha del visitante, enseña los botones, copia,
  anuncia y pide `copiado-de-referencia`. **Importa solo hojas** —`src/lib/fechaDeConsulta.ts`
  (que `atribucion.ts` reexporta) y `src/lib/anuncio.ts`— y el nombre del evento solo por su tipo:
  importar de `atribucion.ts` o el valor de `EVENTOS` le metía el grafo de las Obras y la tabla
  entera del vocabulario, compartida con la búsqueda (4.369 bytes en vez de 1.653).
- Revisar la clave de un Autor fecha y avisa también sus Páginas de Obra
  (`CAMPOS_QUE_PINTA.autor.obra` cuenta `NOMBRE_EN_REFERENCIA`).

### Lee el pasaje (Historia 31.2)

**El texto de `corpus/fuentes/` se publica como pasaje** (AD-30): el párrafo —o la estrofa, o los
bloques contiguos que la Cita cruza— del documento del que sale cada Cita, literal, y es lo único
del cuerpo de un documento de Fuente que entra en el almacén de contenido. **Lo entrega solo el
cargador de posiciones** (`tools/lib/posiciones.ts` → `tools/lib/pasaje.ts`, con el mismo
localizador que el orden del libro), y lo elige `aparicionQueCuenta`; la página lo toma de
`pasajesDeLasCitas` de `src/lib/publicado.ts`, que **solo** llama `src/pages/cita/[slug].astro`.

- Es el primer Desplegable de `.desplegables`, `src/components/LeeElPasaje.astro`, cerrado y solo
  para la Cita con pasaje: un `<p>` por párrafo, un `<br>` entre líneas, las palabras de la Cita en
  `<mark>` y, debajo, la línea de la Fuente con su licencia y el enlace a la edición (misma
  pestaña, `rel="noopener nofollow"`), que compone `lineaDeLaFuente` de `src/lib/atribucion.ts`
  —la misma que pinta `Fuente.astro`—; `'pasaje'` está en `PORTAN_LA_ATRIBUCION`.
- **Qué es un salto lo dice solo `tools/lib/pasaje.ts`** (AD-29): el pasaje trae `parrafos`, los
  tramos de sus párrafos y sus líneas sobre `texto` —`verso`: un verso por línea;
  `prosa-ajustada`: el bloque es una línea y sus `\n` quedan literales; `prosa-por-lineas`: cada
  línea, un párrafo—, y `partesDelPasaje` de `src/lib/pasaje.ts` solo corta. Nunca se recorta.
  El esquema de `posiciones` rechaza, con `problemaDeLosParrafos` del mismo módulo, unos tramos
  que se pisen, se salgan del texto o dejen fuera algo que no sea blanco (una palabra perdida de la
  Cita para el build); el `\r` de un final de línea CRLF queda fuera de los tramos. Un pasaje sin
  Fuente, o con una sin rótulo, para el build nombrando la Cita (`lineaDeLaFuenteDelPasaje`).
- Fuera de Pagefind, del JSON-LD, de lo copiado, la Imagen, el Fragmento y la Tarjeta Social
  (`tests/unit/lee-el-pasaje.test.ts`); sin guion, sin zona ni exención, sin `data-ingreso`, e
  idéntico con cualquier Modelo encendido.
- **`MAX_CARACTERES_DEL_PASAJE` es de Héctor**, y en el árbol está en `undefined`: así ninguna
  página lo pinta. Ninguna prueba fija su valor; las construcciones lo parchean en su copia.
- **`DESPLIEGUE_DEL_PASAJE`** (`src/lib/umbrales.ts`) es la jornada UTC del **primer despliegue en
  que el tope tiene valor** —nunca la del merge, que publica la puerta cerrada—, y la pone Héctor
  en un commit aparte. Es un corte de `CORTES_DE_SERIE_DECLARADOS` que parte solo
  `continuacion-de-cita`; SM-C5 declara sus dos llegadas (`corte.llegadas`), y mientras no llegue
  el informe de `npm run medicion` lo dice con su marca.

### Inserta esta cita (Historia 30.4)

El último Desplegable del bloque, «Inserta esta cita», lleva el Fragmento de HTML estático que se
pega en un blog (FR-57): `src/components/InsertaEstaCita.astro` pinta su `<label>`, un `<textarea
readonly>` con el Fragmento, el botón «Copiar el fragmento» `hidden` y su región `role="status"`.

- **El Fragmento lo compone solo `fragmentoParaInsertar` de `src/lib/atribucion.ts`** (AD-28): un
  `blockquote` con el texto entero y literal, «— {Autor}, <cite>{Obra}</cite>.» (sin Obra, sin
  `<cite>`) y el enlace a la canónica con la marca. Nada más —ni año, ni traductor, ni Fuente—, todo
  escapado con `escapar` de `src/lib/lienzo.ts`, sin guion, imagen, estilo, clase ni recurso del
  sitio. Una canónica que no sea `http(s)` absoluta o lleve `?…` o `#…` detiene la construcción:
  el Fragmento nunca lleva `?de=` ni `?via=`. El marcado literal es un supuesto que revisa Héctor,
  fijado por la tabla de `tests/unit/atribucion.test.ts`. El nombre sale de `firmaDeCita`, la misma
  que pinta la Atribución: con Personaje, «— {Personaje}, <cite>{Obra}</cite>, de {Autor}.» (Historia
  35.4), y el `<label>` dice «su personaje» en vez de «su autor» (prop `conPersonaje`).
- El enlace del Fragmento es **texto del campo**, no un `<a>` de la página: sin zona ni exención.
- `--mono` y `--codigo` (con `--interlineado-codigo`) son **solo** del campo del Fragmento; fuera de
  `tokens.css` e `InsertaEstaCita.astro` no los nombra nadie (`tests/unit/inserta-esta-cita.test.ts`).
- **Sin guion propio.** La isla de Copiar (`CopiarCita.astro`) atiende «Cómo citar» e «Inserta esta
  cita» por atributos neutros: cada bloque `data-copiables`, cada botón `data-copiar-texto`, y lo
  que copia es el `textContent` del `data-copiable` de al lado (una Referencia, o el campo). Un
  bloque copiable nuevo usa esos tres atributos, no un segundo recorrido. `data-como-citar`,
  `data-referencia` y `data-inserta-esta-cita` quedan como identidad (la 30.5 distinguirá el evento
  por ella). Sin evento de medición: copiar el Fragmento entra en el vocabulario con la 30.5.
- Pendiente al fundir la Épica 29: los saltos de verso del Fragmento como `<br>` por `versosDe` de
  `src/lib/verso.ts` (AD-29); hasta entonces el texto va en un solo `<p>`.

### Al pie de la Página de Cita (Historia 24.6)

Tras las acciones y la Tarjeta de Obra (30.1), `src/components/RutasDeSalida.astro` pinta hasta tres grupos, en este orden y
cada uno con su `h2` (`Rotulo.astro`): **«De la misma obra»** —hasta `MAX_CITAS_DE_LA_MISMA_OBRA`
(3) Citas de su Obra, en el orden del libro, con la Tarjeta de Cita `ninguna`, zona `misma-obra`,
y el cierre «Las {n} citas de {título} ›» a la página 1 de la Obra—, **«Más de {Autor}»** —hasta
`MAX_CITAS_RELACIONADAS` (4) del Autor **sin las de su Obra**, con la Tarjeta `obra`, zona
`rutas-de-salida`, y el cierre «Las {n} citas de {Autor} ›» a su Página de Autor; desde la 35.4,
**«Más de {Personaje}»** si la Cita lo declara, con `citasDePersonaje`, el recuento de las Citas que lo
declaran y `cierreDeMasDelPersonaje` a su página: el dueño de las rutas es `dueñoDeLaRuta` de
`src/lib/publicado.ts` (el Personaje si lo hay, si no el Autor; a propósito no es `dueñoDeCita`), que
`RutasDeSalida.astro` recibe por `dueño`, que «Siguiente cita sobre…» exige distinto y que
`problemaDeRutasDeSalida` coteja— y **«Temas»**
(chips, `chip-de-tema`). Como mucho `MAX_CITAS_DE_LA_MISMA_OBRA` + `MAX_CITAS_RELACIONADAS`
tarjetas (hoy, siete); ninguna es la propia ni la de «Siguiente», ni
sale en los dos grupos. El orden de tabulación es el del marcado.

- Lo decide solo `rutasDeSalidaDeCita` de `src/lib/publicado.ts`, pura y determinista por commit
  (ni jornada, ni visitante, ni indexabilidad, ni congelación, ni afiliación), con el `porObra`
  de `citasDeLasObras` —el orden del libro no se recalcula fuera de `src/lib/obras.ts`; lo único
  que se ordena aquí es «Más de», que pone primero las que comparten Tema, como antes de la 24.6—
  y el mismo `siguiente` que la Tarjeta de Obra. **`repartir` es el único reparto** (a pasos iguales, primera y última incluidas,
  orden de entrada conservado; un máximo menor que 2 lanza): lo usan `citasRelacionadas` y
  `citasDeLaMismaObra`, y no se escribe otra aritmética. `citasDeLaMismaObra` lanza, como
  `siguienteCita`, si la Cita no está en el grupo de su Obra. Los cierres los redactan
  `cierreDeLaMismaObra` y `cierreDeMasDelAutor` de `src/lib/atribucion.ts`, sin glifo (lo pone
  `FilaDeBloque`) y sin recortar el título; un recuento menor que 2 lanza.
- **Un grupo vacío no está** —ni rótulo, ni filete, ni hueco— y sin ninguno no hay `nav`. **No
  hay respaldo**: «Explorar por tema» y la sección «Seguir leyendo» hacia el Autor se retiraron,
  y la Atribución sigue enlazando al Autor y a la Obra; el `nav` conserva «Seguir leyendo» como
  nombre accesible del pie entero. Una Obra de dos no tiene «De la misma obra» porque la otra es
  siempre la de «Siguiente», no por una regla de tamaño.
- El componente para la construcción con lo que objete `problemaDeRutasDeSalida`
  (`src/lib/publicado.ts`): un grupo vacío, más tarjetas de las que caben, un cierre que cuenta
  menos de lo que enseña, una Cita de otra Obra u otro Autor, una tarjeta repetida. Que ninguna
  sea la propia ni la de «Siguiente» lo garantiza solo `rutasDeSalidaDeCita`, así que un uso nuevo
  la llama a ella.
- El `nav` va bajo `data-pagefind-ignore="all"` (NFR-13) y **no** lleva `data-zona`: cada `<li>`
  y el `ul` de chips declaran la suya. Sin guion ni `data-ingreso`.
- Pinta textos, Obras y recuentos de otras Citas: es navegación y, por la excepción de Héctor,
  no fecha ni avisa (`tools/lib/cambios.ts`, 24.8, FR-47).

### El Directorio de Obras (Historia 26.4)

`/obras/` lista **toda** Obra de `obrasPublicadas` —también las `noindex` y con congelación, sin
marca que las distinga— bajo su Autor (desde la 35.5, la de un Personaje sin Autor bajo su Personaje,
en la sección «Personajes» tras la A–Z), en el orden de `/autores/` y con la Lista de Obras de su
Página de Autor (el mismo componente y `ordenDeLaListaDeObras` de `src/lib/obras.ts`). Es una
sola página, sin 2+, y crece con cada Obra. Por eso `npm run build` informa siempre, desde
`integraciones/directorios.ts`, «El Directorio de Obras pesa N bytes»; si pasa de
`MAX_BYTES_DEL_DIRECTORIO_DE_OBRAS` (`src/lib/umbrales.ts`, 290 KiB, fijado con un 25 % sobre los
230.455 bytes del día de construirla), **avisa sin romper** y dice que reabre paginar `/obras/`.
Paginar o subir el tope **lo decide Héctor**: ningún agente sube el tope para callar el aviso. La
prueba de foco de `tests/e2e/accesibilidad.spec.ts` tabula cada enlace de la página y lleva
`test.slow()` por ella; si vuelve a agotar el tiempo, es el mismo crecimiento.

**La Lista de Obras de la Página de Autor se pliega; la de `/obras/`, no** (Historia 34.2,
UX-DR130). Con más de `MAX_OBRAS_ANTES_DE_LAS_CITAS` Obras (`src/lib/umbrales.ts`, 3, valor de
Héctor), la Página de Autor enseña las primeras y pliega el resto, en el mismo orden, en un segundo
`<ul class="lista-de-obras">` dentro de un `Desplegable` cerrado rotulado «Y {m} obras más» o «Y una
obra más» —lo redacta solo `rotuloDeObrasPlegadas` de `src/lib/atribucion.ts`—; «Y {n} citas sin
obra documentada.» va tras el desplegable. Es el mismo componente con la prop obligatoria
`pliegue: typeof Desplegable | false`: la Página de Autor importa `Desplegable` y lo pasa, y
`/obras/` pasa `false`. Es el componente y no un booleano porque Astro emite la hoja de todo lo que
un componente importa, se renderice o no: si `ListaDeObras` importara el Desplegable, el `<style>`
de `/obras/` ganaría sus reglas y su HTML cambiaría. `ListaDeObras` solo importa su tipo, y el
corte lo hace `partirLaListaDeObras` de `src/lib/obras.ts`: un `import` de `umbrales.ts` en el
componente, arista nueva del grafo, bastaba para que Astro reordenara la hoja en línea de `/obras/`.

### Las Obras de la portada (Historia 28.3)

Entre «La cita de hoy» y «Temas», la portada enseña hasta `OBRAS_DE_LA_PORTADA` (6, en
`src/lib/umbrales.ts`) Obras de Autores distintos, que elige **solo** `obrasDelDia` de
`src/lib/citaDelDia.ts` con la jornada del build: rondas sobre la lista circular de Autores en el
orden del Directorio, una ventana que avanza tantos puestos como Obras salen y, en cada aparición de
un Autor, su siguiente Obra en el orden de su Lista de Obras. No recibe la Cita del Día ni las
fijaciones de `corpus/portada.json`: fijar una jornada no mueve las Obras.

- **Rotan solo entre las indexables** (`obrasDelConjunto(…).indexables`, la lista de
  `rutasIndexables`), con la congelación ya aplicada por `obrasIndexables`: la portada no la lee.
  Sin ninguna indexable —también si la congelación no deja ninguna— **no hay bloque**: ni rótulo, ni
  filas, ni el cierre a `/obras/`, que entonces solo se alcanza por la cabecera.
- El cierre «Las {n} obras ›» cuenta **todo** el Directorio de Obras (`directorioDeObras`), también
  las que no se indexan, y no las seis de hoy.
- Las filas van dentro de `LoQueRota.astro`; el rótulo y el cierre, fuera. `integraciones/indexables.ts`
  rompe el build si alguna Obra del conjunto del que rotan —no solo las de hoy— no tiene página en
  `dist/` o la tiene con `noindex` (AD-17).

## Temas, Colecciones y Autores de la portada (Historia 28.4)

Tras «Obras», la portada enseña **todos** los Temas de `temasPublicados` (chips, zona
`chip-de-tema`), **todas** las Colecciones de `conjunto.colecciones` —ya resueltas y sobre su
umbral: la página no filtra— y **ocho Autores**, no la lista entera:

- Cada Colección va en su fila: el chip y, debajo, su criterio entero en `p.criterio`
  (`id="criterio-de-{slug}"`), que el chip lleva como descripción por `aria-describedby`. Zona
  `colecciones` en el `ul`; el criterio no enlaza.
- «Autores» son los de `autoresDestacados` (27.6, `src/lib/publicado.ts`), en el orden en que los
  devuelve —el del Directorio—, como Filas de bloque con el nombre en la serif y zona
  `autores-de-portada`; la página no ordena ni elige. Detrás, el cierre «Los {m} autores, de la A a
  la Z ›» a `/autores/`, que redacta `cierreDeLosAutores` de `src/lib/atribucion.ts` con la m de
  `autoresPublicados`, la misma de la línea de cifras. Sin ningún Autor publicado no hay sección.
- La lista entera de Autores se fue, y cada Autor queda a dos saltos por `/autores/` (cierre y
  cabecera). `grafoDelModelo` **no** cuenta los destacados entre sus aristas (AD-11): cambian con los
  recuentos. Por eso el aviso «NFR-5 en el modelo» sigue: nombra las Citas que hoy solo acercan los
  destacados —una de la página 2+ de un Autor destacado y sin Tema publicado— y que una orden que
  retira no puede dar por alcanzadas. **Ojo**: como los ocho cambian con los recuentos, un alta,
  una aprobación o una retirada que saque de ellos al Autor de una de esas Citas puede **romper el
  build siguiente** sin que ninguna orden la haya nombrado antes (diferido en
  `deferred-work.md`; si las órdenes deben comparar los destacados, lo decide Héctor). Se cierra
  dándole a la Cita un Tema publicado o una Colección.
- Tras el cierre de «Autores» no va nada más de la columna salvo la invitación a sostener
  (`Sostener`, si las donaciones se encienden): `tests/unit/ingreso-construido.test.ts` lo exige.
  El cierre lleva su fila en `COLOCACION` de `tests/unit/medicion.test.ts` (`/` → `/autores/`,
  `autores-de-portada`).

## Curar una Colección

Una Colección se cura con su orden, nunca escribiendo el YAML a mano:

```
npm run coleccion -- crear "Frases cortas para reflexionar" --criterio "Citas de una sola frase."
npm run coleccion -- asignar frases-cortas-para-reflexionar <slug-de-cita> [<slug-de-cita>...]
npm run coleccion -- quitar frases-cortas-para-reflexionar <slug-de-cita>
npm run coleccion -- estado frases-cortas-para-reflexionar     # cuántas Citas le faltan
npm run coleccion -- listar
npm run coleccion -- despublicar frases-cortas-para-reflexionar
npm run coleccion -- publicar frases-cortas-para-reflexionar
```

**Qué impone la orden que el build no puede imponer.** El esquema juzga un fichero: que
tenga nombre y criterio, que el criterio quepa en una descripción, que cada miembro tenga
forma de slug. Lo que ningún esquema puede ver es la relación entre ficheros, y ahí es
donde la orden es la única puerta que existe:

- **que un miembro esté publicado.** `miembros` es una lista de slugs y jamás una
  referencia dura de esquema —si lo fuera, mover una Cita a `corpus/_revision/` rompería el
  build—, así que el build no puede saber si un slug es una Cita en revisión. La orden sí, y
  la rechaza. Editar el YAML a mano **sí se salta esta regla**: el slug de una Cita en
  revisión pasa la construcción y desaparece en silencio del listado.
- **que el slug exista.** Una errata se rechaza al escribirla; al build le da igual y solo
  la cuenta después como desajuste.

Lo demás sí es comodidad: nombre, criterio y forma de los miembros los aplica el esquema
igual, se edite el fichero como se edite, y el build se rompe si se incumplen.

Despublicar **mueve** el fichero a `corpus/_colecciones-retiradas/`, como retirar una Cita
lo mueve a `corpus/_revision/` (AD-2). No borra nada y no toca ninguna Cita; `publicar` lo
trae de vuelta. `quitar` y `despublicar` se niegan con código 1, sin escribir, si dejarían
fuera de alcance una Cita que solo la Colección acercaba a la portada (NFR-5, Historia 26.8):
el parte la nombra con sus Temas y recuentos, y antes hay que darle otro camino. Ese directorio **no se versiona con `.gitkeep`**, a diferencia de
`corpus/_revision/`, `corpus/fuentes/` y `corpus/colecciones/`: lo crea la propia orden la
primera vez que se retira algo, y versionarlo vacío exigiría un fichero en `corpus/` que
ninguna Colección real justifica todavía. Cuando se retire la primera de verdad, el
directorio entra en el repositorio con ella y la excepción desaparece sola.

Curar la primera Colección de verdad es de Héctor: `corpus/colecciones/` se versiona vacío
a propósito y ningún agente siembra Colecciones en él.

## Componer un lote de jornadas

Publicar un día cuesta dos minutos con el Kit, pero exige estar ahí ese día. Un lote deja
varias jornadas preparadas de una sentada:

```
npm run jornada -- fijar 2026-08-24 <slug-de-cita>
npm run jornada -- fijar 2026-08-24 <slug> 2026-08-25 <slug> 2026-08-26 <slug>
npm run jornada -- soltar 2026-08-25 [2026-08-26 ...]
npm run jornada -- listar
```

**No hay ningún calendario del lote.** `fijar` escribe en `corpus/portada.json`, que es
donde `src/lib/citaDelDia.ts` ya busca antes de rotar desde la v1. Por eso lo compuesto por
adelantado y lo que se compondría el día son lo mismo: derivan de la misma fijación, y no
hay dos orígenes entre los que desempatar. Si alguna vez hace falta añadir un segundo sitio
donde vive una jornada, la respuesta es que no.

**Lo versionado es la fijación, nunca el material.** El material se deriva en cada
construcción, así que cambiar la Cita de una jornada ya compuesta la recompone sola: no
existe nada guardado que pudiera quedarse viejo. Y el lote es reanudable, porque `fijar`
añade y jamás vacía: `listar` enseña hasta dónde se llegó.

**Qué impone la orden que el build no puede imponer.** `corpus/portada.json` no es una
colección y ningún esquema lo juzga, así que aquí la orden es la única puerta que hay:

- **que el slug sea una Cita publicada.** Una que sigue en `corpus/_revision/` se rechaza:
  una fijación no adelanta contenido en revisión.
- **que esté marcada apta para portada** (FR-15). Es la regla que más falta hace. `citaDelDia`
  busca la Cita fijada **entre las aptas** y, si no está, ignora la fijación y rota para no
  dejar la portada muda — de modo que fijar una Cita sin marcar no falla: publica otra cosa
  el día que toque, sin avisar a nadie. `listar` y `/lote` marcan también las fijaciones que
  se quedaron mudas después, por retirarse la Cita o perder su marca.
- **que la jornada no haya pasado.** Fijar un día vencido no publica nada, porque ninguna
  construcción vuelve a componer la Cita del Día de ayer. «Pasado» se juzga contra la más
  temprana de dos lecturas —la del calendario local de quien ejecuta la orden y la UTC del
  build—, así que solo se rechaza lo que ya pasó en las dos: a la una de la madrugada
  peninsular las dos discrepan, y rechazar por error el día que la persona tiene por futuro
  deja la orden inservible justo cuando se usa. Un día vencido de más no publica nada y sale
  marcado con «·» en `listar`. Si `FECHA_JORNADA` está en el entorno, manda sobre las dos y
  la orden lo avisa por la salida de error.

Fijar la misma Cita en dos jornadas se admite y se avisa: repetir puede ser intencionado,
pero casi siempre es un descuido al pegar una lista.

El material compuesto se mira en `/lote`, que es el Kit de las jornadas que vienen: `noindex`,
fuera del sitemap y de los dos buscadores, y por la misma declaración única de
`src/lib/superficies.ts`. `/kit` y `/lote` se enlazan entre sí —son la misma herramienta en
dos momentos— y ninguna superficie del producto enlaza a ninguna de las dos, que es lo que
significa que no se llega desde la navegación. Se entra escribiendo la dirección.

El marcado del material lo comparten las dos páginas en `MaterialParaPublicar.astro`. Los
datos ya los comparten por `materialDelKit`; con la vista duplicada, «indistinguible» sería
cierto solo por dentro y el lote acabaría enseñando otra cosa en cuanto alguien tocara el Kit.

**`corpus/portada.json` lo puede escribir una persona y ningún esquema lo juzga**, así que el
sitio lo lee por `src/lib/portada.ts`, que descarta lo que no entiende en vez de tumbar el
build. La orden, en cambio, rechaza y lo dice: delante de ella hay alguien que puede
corregir. Las dos preguntan a `esJornada`, el único dueño de qué tiene forma de jornada.
Antes de la Historia 13.1 una clave mal escrita era inerte porque solo se consultaba la de
hoy; el lote las enumera todas, y una como `manana:` tumbaba `npm run build` entero.

Fijar jornadas de verdad en el repositorio es de Héctor: `corpus/portada.json` se versiona
con `fijaciones` vacío a propósito y ningún agente fija jornadas en él.

## Componer una Pieza de Canal

El Canal propio sabía producir un solo formato: una Cita suelta. Una Pieza reúne varias
Citas del Corpus en una sola imagen, para cuando cuatro Citas del mismo Tema dicen juntas
algo que ninguna dice sola, o anuncia una Colección entera:

```
npm run pieza -- componer --red instagram <slug> <slug> [<slug>...]
npm run pieza -- componer --red x <slug> <slug> --salida /tmp/prueba.png
npm run pieza -- coleccion <slug-de-coleccion> --red instagram
```

**Se compone en `tools/` y su salida no se versiona** (AD-15). El plano lo fija quién
consume el artefacto: el build para lo que pide un tercero sin JavaScript (la Tarjeta
Social), el cliente para lo que pide alguien con el navegador delante (la Imagen de Cita), y
`tools/` para lo que **ningún visitante pide a demanda** — la Pieza la compone el editor
cuando decide qué Citas van juntas. (Que se componga de una en una o en tanda no viene al
caso: lo que sostiene AD-15 es quién la pide, no cuántas salen por invocación.) El PNG cae en
`piezas/`, que está en `.gitignore`: lo versionado es la decisión —qué Citas van juntas y a
qué cuenta—, nunca el artefacto. Repetir la misma orden sobrescribe la misma Pieza byte a
byte.

**Con `--salida` esa garantía deja de ser del sistema.** El fichero cae donde diga quien
invoca, que puede estar dentro del repositorio, así que el parte no afirma ahí que esté
ignorado: lo dice cuando es verdad —destino por omisión— y avisa de quién es la
responsabilidad cuando no puede saberlo. Una frase tranquilizadora sobre lo único que AD-15
manda vigilar es peor que ninguna frase.

**Una red por composición, y un solo enlace.** La Pieza declara un único destino y lo marca
con `enlaceConOrigen` (FR-22). En `componer` ese destino es **la portada**: una Pieza de tres
Citas no puede enlazar a una de ellas sin favorecerla, y la portada es la única superficie que
las contiene a todas sin elegir. En `coleccion` es **la Página de Colección**, y esa es la
diferencia entre las dos subórdenes. La ruta la da `rutaDeColeccion` en
`src/lib/superficies.ts`, donde está declarada la familia: escrita a mano aquí, un cambio de
ruta llevaría al visitante a un 404 semanas después de publicar, sin que nada fallara.
Publicarla en dos cuentas son dos composiciones, una por marca.

**Qué rechaza la orden, y por qué rechaza en vez de descartar.**

- **una Cita que pasa de `MAX_CARACTERES_IMAGEN`** no entra, por la misma regla que le niega
  Imagen de Cita (FR-10). Componer la Pieza sin ella y callarlo convertiría un error de
  selección en un artefacto publicado al que le falta una Cita, y eso no se ve hasta después
  de publicarlo. La orden nombra el slug y la regla.
- **lo que no cabe no se encoge.** El alto se calcula antes de componer nada. Si el apilado
  se pasa, la Pieza no se compone y la orden dice cuántas caben. No hay «ajustar un poco el
  tamaño»: los cuerpos salen de `src/lib/tramos.ts` y bajarlos sería devolverle a la
  plantilla la decisión que AD-8 le quitó. Ausencia antes que mutilación (NFR-12): jamás se
  recorta, abrevia ni se ponen puntos suspensivos.
- **una sola Cita** no es una Pieza: para eso está la Imagen de Cita, que compone el
  visitante en su navegador (AD-7).
- **una Cita cuyo Autor no está en el corpus, o cuya ficha no trae nombre.** Se compondría
  con un hueco donde va la firma, y «ninguna Cita aparece sin Autor» es criterio de
  aceptación de la épica entera.
- **texto más ancho que el lienzo.** El reparto en líneas no parte palabras nunca, así que
  una indivisible se sale por el lado y el PNG sale **bien** con la palabra cortada. Se mira
  el texto, el Autor y la procedencia, porque las tres se componen.
- **un slug repetido, uno inexistente, uno en `corpus/_revision/` o uno que no tiene forma de
  slug** —este último porque de él sale el nombre del fichero, y uno con `/` o `..` sacaría el
  PNG de `piezas/`, donde ya no está ignorado. Igual que `--salida`, que tiene que ser una
  ruta `.png` y no un directorio. Nada se escribe hasta que la selección entera vale.

**El apilado cuenta los versos** (Historia 29.3): cada salto de una Cita en verso abre línea en
`repartirEnLineas`, así que una selección que cabría de corrido puede no caber, y `cabenEnPieza`
lo dice como siempre, con cuántas caben.

**Los tamaños son una columna más de `src/lib/tramos.ts`** (`pixelesEnPieza`), no un número
escrito en la plantilla. El lienzo de la Pieza apila varias Citas, así que el cuerpo que le
toca a cada una no es el de la Imagen; calcularlo aparte es justo lo que la regla impide. El
lienzo —1080 cuadrado, margen 96— es el de la Imagen de Cita, y se declara **aparte a
propósito**: `public/islas/imagen.js` ya lo declara para sí porque vive fuera del empaquetado,
con URL estable, para que el `import()` diferido de AD-6 funcione, y no puede importar de
`src/`. Dentro del empaquetado el dueño es `src/lib/pieza.ts`, y de ahí lo hereda la Pieza de
Colección, que compone en el mismo lienzo y con la misma tabla.

El escapado del SVG, el reparto en líneas, la paleta y las familias los comparten la Tarjeta
y la Pieza en `src/lib/lienzo.ts`. Dos módulos que rasterizan no pueden tener dos algoritmos
de salto de línea ni dos paletas: empiezan idénticos y divergen a la primera corrección, y
entonces una Cita cabe en uno y no en el otro —o el filete queda de dos colores— sin que nadie
lo vea hasta poner las dos imágenes juntas. Las fuentes del rasterizado siguen siendo las del
sistema, como en la Tarjeta.

La atribución del texto para publicar sale de `src/lib/atribucion.ts`, la misma que se lleva
el visitante al copiar. Cada Cita lleva además su Autor **visible en la imagen**, uno por
Cita: una Pieza reúne Autores distintos y un pie común los atribuiría todos a uno.

### La Pieza que anuncia una Colección

`npm run pieza -- coleccion <slug> --red <red>` compone la misma plantilla con dos
diferencias, y son el contenido entero de la historia: el lienzo lleva **el nombre de la
Colección** como título —con el tratamiento que `DESIGN.md` le da al Nombre de Colección,
`headline-md` de
`_bmad-output/planning-artifacts/ux-designs/ux-brainlySabiduria-2026-08-10/DESIGN.md`— y el
enlace único apunta a su Página. Las Citas no se nombran en la orden:
salen de la pertenencia declarada, **en el orden en que el fichero las declara**, porque ese
orden es curación y no ordenación del sistema.

**Por qué el umbral no se comprueba en `tools/` —y no se puede— y por qué esta suborden
excluye en vez de rechazar está escrito una sola vez, en la cabecera de
`src/lib/coleccionEnPieza.ts`.** Léelo ahí antes de tocar la selección; aquí solo el resumen
operativo. No escribas un `if` con `MIN_CITAS_POR_COLECCION` en `tools/`: la Colección llega
por `coleccionesPublicadas` y la selección exige un tipo que solo esa función produce, así que
la regla no se recuerda, se compila.

**Todo lo que no entra se dice, y son tres listas distintas.** Las Citas excluidas con su
motivo —pasa de `MAX_CARACTERES_IMAGEN`, su Autor falta o no tiene nombre, tiene texto más
ancho que el lienzo, o ya no cabe en el apilado—; los miembros **declarados que no resuelven**,
que son erratas o Citas retiradas a `corpus/_revision/` y que no cuentan ni para el umbral ni
para la Pieza; y, cuando el nombre de la Colección es lo que no deja sitio a las Citas, se
nombra al nombre en vez de culparlas una por una. Si de todo eso no quedan dos Citas, no hay
Pieza.

Se rechaza, con código 1: una Colección **retirada** —que es estar en
`corpus/_colecciones-retiradas/` (AD-2)—, una que no existe, una cuyo fichero **no cumple el
esquema del build** —lo juzga `declaracionDeColeccion`, no una redacción propia de la orden, y
el nombre es justamente lo que la Pieza anuncia— y una **por debajo de su umbral**, diciendo
cuántas tiene y cuántas le faltan con el mismo renglón que `npm run coleccion -- estado`.
Códigos: **2** es la forma de la invocación (bandera desconocida, `--red` ausente, cero o dos
slugs) y **1** es lo que la invocación dice, incluido un slug con forma de ruta — igual que en
`componer`.

El PNG por omisión es `piezas/pieza-coleccion-<slug>.png`, con su propio constructor
(`nombreDePiezaDeColeccion`): el de las Citas sueltas une slugs con guion doble y resume la
cola como «y N más», que sobre una Colección borraría del nombre justo lo que anuncia.

## Encender un Modelo de Ingreso

Los cuatro Modelos —donaciones, afiliación de libros, producto propio y publicidad
acotada— tienen un solo dueño de su estado: `src/lib/ingreso.ts`. **Encender uno es cambiar
un `false` por un `true` ahí, y nada más**; `git revert` de ese diff lo apaga, y git registra
cuándo y por qué. No hay bandera de entorno, ni casilla de panel, ni consulta al receptor que
encienda nada, y no debe haberla: el requisito de verdad es poder **apagar** el mismo día un
Modelo que suba el ingreso degradando el rebote de la Página de Cita.

**Encender las donaciones ya no exige tocar ninguna página.** La invitación está construida
—`src/components/Sostener.astro`, y la portada, `/buscar` y `/404` preguntan por ella con
`modelosEnRuta('<su ruta>')`—, así que el commit del encendido es el booleano y nada más.

**Ese mismo commit tiene dos requisitos que el booleano no trae puestos**, y saltarse
cualquiera de los dos publica una invitación que no debería haberse publicado:

1. **Abrir el `destino` y comprobar que existe.** La dirección de Ko-fi que declara el Modelo
   se supuso por el nombre del dominio y nadie la ha abierto todavía. Es manual porque es lo
   único que ninguna puerta alcanza a comprobar, y conviene ver los dos casos por separado:

     · un destino **ausente o mal formado** —vacío, sin `https://`— **detiene la
       construcción**, así que no llega a publicarse;
     · un destino **bien formado y equivocado** construye y se publica sin que nada proteste,
       y el visitante que quiso apoyar el sitio aterriza donde no hay nada.

2. **Correr el barrido de accesibilidad con el Modelo encendido:**
   `npx playwright test tests/e2e/ingreso-accesible.spec.ts --project=escritorio`. Ninguna
   otra prueba mira la invitación: la suite de accesibilidad barre el sitio del repositorio,
   donde las donaciones están apagadas y no hay invitación que barrer. Esta construye un sitio
   parcheado —la copia temporal, nunca el árbol (AD-21)— y le pasa axe a las tres superficies
   con la invitación puesta. El CI no corre las pruebas de punta a punta, así que esto no lo
   comprueba nadie por su cuenta. Si sale en rojo, se aborta el encendido.

Los dos pasos están escritos también en `DESPLIEGUE.md` §4 —con lo que tarda la orden, los
puertos que necesita libres y la comprobación posterior al despliegue—, que es lo que se lee
el día de cerrar LC-4.

Hoy los cuatro están apagados. Para consultarlos:

```
npm run ingreso            # estado, Umbral y cifra medida —o por qué no es medible
npm run ingreso -- --json  # lo mismo como datos
```

La orden **informa y no enciende nada**: no escribe en ninguna parte. Sale con código 0 pase
lo que pase con el receptor —sin desplegar, caído o contestando cualquier cosa—, porque el
flujo diario que la llama con `--anotar` es el mismo que despliega el sitio en vivo, y un
aviso capaz de tumbarlo ataría la reconstrucción diaria a un plano que el sitio nunca lee
(AD-14).

**Hoy la cifra no es medible, y cerrar LC-4 no basta para que lo sea.** Falta LC-4 —el
receptor sin desplegar, `MEDICION_ENDPOINT` sin definir— y la orden lo dice nombrándola; pero
esa variable es la dirección de **ingesta de balizas** (`DESPLIEGUE.md` §3) y el receptor
contesta 204 a todo lo que no sea un `POST`: escribe y no publica. Para que haya cifra hace
falta un paso más que no es de esta historia: que el receptor publique una lectura agregada,
o leerla con `npx wrangler d1 execute`. La orden lo dice así en vez de fingir un cero.

**Junto al estado vive qué superficie admite qué Modelo**, en el mismo fichero y con la misma
identidad con la que se declaran en `src/lib/superficies.ts`. Las superficies de **lectura**
—la Página de Cita, la Página de Colección y, desde la 22.4, la Página de Obra— tienen dos Modelos vedados, y la declaración los
rechaza: **donaciones y publicidad acotada**. La exclusión nace de la invitación de donación,
que vive en portada, búsqueda y 404, y aguas arriba se estrechó a la publicidad, el único
Modelo que degrada la superficie que produce el ingreso.

**La admisión se nombra por superficie y se consulta por ruta** (Historia 17.5). `admitidoEn`
sigue diciendo el fichero de la superficie, pero las páginas preguntan
`modelosEnRuta('<su ruta>')`, que resuelve la ruta con el mismo predicado de
`src/lib/superficies.ts` y **excluye por forma** las páginas 2+ de un listado: admitir un
Modelo en el listado de Tema lo pone en `/tema/x/` y nunca en `/tema/x/2/`. La restricción es
solo de forma: lo que se declare servicio por contenido —el `noindex` de una Obra que repite
otra, 22.4— no restringe ninguna admisión. Por eso no hay forma de escribir «también la
página 2» en `admitidoEn`, y la prueba de `dist/` juzga cada ruta, no cada fichero.

**La Página de Autor no admite ningún Modelo, y la afiliación solo la Página de Obra** (AD-20
v7.1). `revisarDeclaracionDeIngreso` rechaza las dos cosas. La excepción que tenía la
afiliación en la Página de Cita se revocó: su enlace nacerá de la Procedencia en la Página de
Obra, que existe desde la 22.4 y es superficie de lectura —rechaza donaciones y publicidad—.
Es la **única** donde la afiliación puede admitirse, y desde la 22.9 la admite (página 1, se
indexe o no; nunca la 2+). **Qué edición se enlaza** se decide con la cuenta delante, ficha a
ficha.

### Encender la afiliación de libros (Historia 22.9)

Todo el camino está construido y apagado: el conjunto cerrado de tiendas `TIENDAS` en
`src/lib/ingreso.ts`, el campo `ediciones` de la Ficha de Obra juzgado por el esquema
(`src/lib/admision.ts`), `urlDeEdicion`, que añade la marca a la dirección al construir, y las
ediciones en venta (`src/components/EdicionesEnVenta.astro`) dentro del desplegable «Dónde leer
esta obra», bajo el grupo «Gratis»: desde la 33.2, los grupos «Electrónica» y luego «Impresa»,
con el mismo Rótulo de grupo que «Gratis», en un único `data-ingreso`, y dentro de cada uno por
tienda en el orden de `TIENDAS` y, a igual tienda, en el de la ficha. El reparto lo decide solo
`edicionesPorFormato` de `src/lib/ediciones.ts`; un formato sin ediciones no deja rótulo ni
hueco, y no hay rótulo de tienda ni «Ediciones en venta». (Que el orden sea el de `TIENDAS` y no
el de la ficha es la pregunta abierta de la Épica 33, aceptada por delegación de Héctor y
pendiente de `bmad-ux`.) El repositorio versiona **`TIENDAS` vacío**, y mientras lo esté el
esquema rechaza toda edición: ninguna ficha puede declarar una.

1. **Las tiendas las declara Héctor** en `TIENDAS`, y **sin marca** (Historia 33.1):
   `{ clave, nombre, dominio, parametro }`, con el campo `marca` omitido —nunca `''` ni
   `undefined` escrito—. Así se curan sus ediciones sin haber solicitado la cuenta, que es lo
   que arranca el plazo de ventas. La `marca` la añade Héctor el día que solicita la cuenta,
   **nunca un agente**: el repositorio es público y la marca queda a la vista, así que **ningún
   agente escribe una tienda ni una marca**. `npm run ingreso` dice qué tiendas no tienen marca
   (y `--json`, `conMarca` por tienda, sin la marca ni el parámetro).
2. **Las ediciones se declaran con su orden**, nunca escribiendo `ediciones` a mano:

   ```
   npm run obra -- edicion <ficha> <tienda> <impresa|electronica> <url> [--descripcion "<texto>"]
   ```

   La dirección va **sin** marca —el esquema rechaza la que ya trae el parámetro de la tienda— y
   tiene que ser `https://` del dominio de la tienda o de un subdominio suyo. Se niega con
   código 1 y sin escribir si la familia Obra está congelada (`CONGELACION_DE_OBRAS`, SM-11), si
   la tienda no es del conjunto o si el esquema la rechaza (otro dominio, un puerto, el
   parámetro de la marca en cualquier capitalización); con 2, la forma de la invocación. Si la
   Obra no tiene ninguna Cita cotejada, declara igual y avisa de que no se pintará —salvo si tiene
   derechos vigentes, donde se pintará sola (35.9) y no avisa—. Una tienda
   sin marca admite ediciones con las mismas reglas, y el parte dice que la edición no se
   pintará hasta que Héctor declare la marca y encienda el Modelo.
   `quitar-edicion <ficha> <n>` la quita (1 si no hay esa posición).
   Las órdenes que reescriben una ficha conservan sus ediciones; `reunir` no hereda las de la
   absorbida y lo dice.
3. **Encender es el booleano**, y en lugar del `destino` que exigen los demás Modelos exige
   **al menos una tienda declarada** y que **toda** tienda declarada tenga marca: sin tiendas
   el build se para, y con alguna sin marca también, nombrando cada una por clave y nombre
   (`revisarDeclaracionDeIngreso`; `urlDeEdicion` solo acepta por su tipo una `TiendaConMarca`).
   Una edición solo se pinta en una Obra con alguna Cita cotejada —la edición en venta nunca va
   sola (FR-54)—; si no la hay, el build avisa «Ediciones sin edición cotejada» nombrando la
   ficha. **La excepción es la Obra con derechos vigentes** (Historia 35.9, FR-70, AD-20 y AD-25
   v9.1): la de todo Personaje, la de un Autor vivo y, con plazo, la de un fallecido cuyo plazo
   corre. Lo decide `derechosDeLaObra` de `src/lib/obras.ts` (el dueño de la ficha juzgado por
   `derechosVigentes` de `src/lib/clase.ts`; nunca la ficha), y la Obra resuelta lo lleva en
   `derechosVigentes`. Su página 1 no tiene «Gratis», ni frase de lo tomado, ni «Ninguna de sus citas
   tiene todavía documento cotejado.», ni «Cómo empieza», ni «Cómo citar», y su línea de Ficha técnica
   va sin traductor; con el Modelo encendido y admitido y sin congelación, «Dónde leer esta obra» —el
   mismo rótulo y el mismo `Desplegable`— lleva **solo** sus ediciones en venta, por formato y por
   tienda, en un `data-ingreso`; si no, no hay desplegable ni hueco (`dondeLeer` da `ventaSola` y la
   página decide que exista), y el build no avisa de ella. Lo cotejado es de la clase de siempre: la
   Fuente de una atribuida no hace línea de «Gratis», no cuenta en `fuentes` ni en `edicionCotejada`
   ni encabeza la edición, y sí cuenta en el total de la frase de lo tomado.

   Apagada, `dist/` es idéntico byte a byte con tiendas con marca o sin ella y con
   ediciones o sin ellas: lo construye en cuatro variantes `tests/unit/ediciones-en-venta.test.ts`.
   **Con la familia Obra congelada** (`congelacionVigente()`, SM-11) ninguna Página de Obra pinta
   ediciones aunque el Modelo esté encendido: la página no las compone, la ficha las conserva y
   «Dónde leer esta obra» sigue en su sitio (AD-25, Historia 33.2).
4. **Las dos pruebas de los dos estados, con el Modelo encendido**: la de `dist/`,
   `npx vitest run tests/unit/ediciones-en-venta.test.ts` —encendida es la apagada más el bloque
   en cada Página de Obra, fuera de `obra/` los dos `dist/` son idénticos, y congelada ninguna
   página lleva `data-ingreso` y cada Página de Obra sale igual encendida y apagada—, y el barrido
   de accesibilidad,
   `npx playwright test tests/e2e/ingreso-accesible.spec.ts --project=escritorio`, que barre
   la Página de Obra con dos ediciones de una tienda inventada en la copia y espera los rótulos
   «Electrónica» e «Impresa».

**Retirar una tienda** de `TIENDAS` exige antes quitar con `quitar-edicion` todas sus ediciones
de **toda** ficha, activa en `corpus/obras/` o retirada en `corpus/_obras-retiradas/`: el
esquema rechaza una edición de una tienda que no existe, y eso rompe el build y cualquier orden
que lea las fichas (y restaurar una ficha retirada que la traiga).

**Quitar la marca de una tienda** —la cuenta de afiliado se cierra, como ya pasó una vez— exige
**apagar antes el Modelo**: encendido, una tienda sin marca para el build. Apagado, la tienda se
queda declarada sin marca, con sus ediciones curadas, y `dist/` no cambia; el campo se omite,
nunca se deja en `''` ni en `undefined`.

**El programa de afiliados puede exigir su propia declaración literal en el sitio** —un texto
fijo, en un sitio concreto—. La del bloque («Enlace de afiliado: si compras, el sitio recibe una
comisión sin coste para ti.», en `EdicionesEnVenta.astro`) es la de `EXPERIENCE.md`, no la del
programa: el día de encender se comprueba contra las condiciones de la cuenta y, si piden otra,
se cambia antes del commit del encendido.

`npm run ingreso` dice cuántas tiendas hay («ninguna tienda declarada» hoy), y el Umbral de la
afiliación sigue disparando **solicitar** la cuenta, no encenderla.

**El tope de guion se mide donde se admite.** `tests/unit/ingreso-construido.test.ts` construye
una copia con todos los Modelos que alguna superficie admite encendidos y la medición puesta,
y exige que cada ruta con un `data-ingreso` quede bajo `MAX_BYTES_DE_GUION`. Admitir un Modelo
en una superficie nueva la mete en esa medida sin tocar la prueba.

Un Modelo no se aloja jamás en el armazón compartido: es una línea, aparece en todas partes e
incluye la Página de Cita.

**Lo que un Modelo ponga en una página va marcado con `data-ingreso="<id>"`.** No es
decoración: `tests/unit/ingreso-construido.test.ts` recorre el `dist/` construido y exige que
lo marcado en cada ruta esté encendido y admitido en esa ruta. La declaración la vigila `npm test` y
también el build: desde la 14.2 tres superficies importan `src/lib/ingreso.ts`, así que
`astro build` lo evalúa al cargar y una declaración que no se sostiene detiene la construcción.
Con todo apagado eso significa que un Modelo apagado es **invisible y no latente** (UX-DR35)
—ni hueco reservado, ni contenedor vacío, ni comentario—, y encendido significa que no puede
aparecer donde no se admite.

**Cuidado con el `<style>` de un componente de Modelo: se emite aunque no se renderice.** Astro
recoge los estilos por el grafo de importaciones, no por lo que se dibuja, así que un bloque
`<style>` en `Sostener.astro` dejaría su regla `.sostener` en el `<head>` de las tres páginas
con las donaciones apagadas — un hueco reservado en toda regla, y `dist/` dejaría de ser
idéntico al de antes. Por eso ese componente lleva la presentación en atributos `style`, dentro
del elemento marcado. Vale para cualquier Modelo que venga después: lo que emita empieza y
acaba dentro de su `data-ingreso`.

**Un Umbral cruzado no enciende nada, y en la afiliación ni siquiera habla de encender.**
Amazon Afiliados cierra la cuenta que no logra 3 ventas cualificadas en 180 días desde el
alta, y la del proyecto ya se cerró una vez por esa regla: allí el Umbral dispara *solicitar
la cuenta*, un acto con reloj propio. Por eso cada Modelo declara **qué dispara** su Umbral, y
por eso no se escribe en ningún sitio la equivalencia «cruzado ⇒ encender». Los cuatro
Umbrales viven en `src/lib/umbrales.ts` y en ningún otro: ni en la orden, ni en el paso de CI,
ni en ninguna página.
