# Revisión de la espina v9.3 — rúbrica y realidad

2026-12-29. Alcance: el diff sin commitear de `ARCHITECTURE-SPINE.md` contra `b9448899bb`. Solo lectura: no se construyó, no se corrió la suite y no se consultó nada remoto. Los límites externos se dan por verificados por quien encargó la revisión.

**Veredicto: apta con correcciones.** El cambio describe bien lo que está en vivo y no deja el tope de peso ni GitHub Pages como vigentes en ninguna regla. Hay una afirmación falsa (la caché de Vite), una regla sin comprobación suficiente (AD-36, el panel) y tres frases que prometen más de lo que hay.

## Las tres preguntas

| Pregunta | Respuesta |
|---|---|
| ¿Ningún fichero de pruebas lee el `dist/` del repositorio ni depende de otro? | **Cierto en `tests/unit`**, por búsqueda estática: todo `dist` leído cuelga de una copia temporal, y ningún fichero importa otro `.test.ts`. **Falso en `tests/e2e`**: Playwright sirve el `dist/` del repositorio (H5). No hay prueba que vigile la regla. |
| ¿El paso final juzga los ficheros sin lo que rota? | **Cierto.** `medirDist` aparta los cinco, `veredictoDeFicheros` solo acepta el tipo `Juzgado`, y `tests/unit/peso.test.ts:197` lo fija. |
| ¿Una prueba exige la regla de `_redirects`? | **A medias.** Solo por el primer segmento de la ruta (H3). |

## Hallazgos principales

### H1 · Alta — AD-36 prohíbe reescribir en el borde, pero su comprobación solo ve un caso
- **Espina:** «Nada que inyecte o reescriba se enciende en el panel […] se comprueba sobre el sitio en vivo, con la orden de `DESPLIEGUE.md` §8, tras tocar el panel».
- **Realidad:** esa orden es `curl … | grep -c cloudflareinsights` sobre `/`. No ve un `robots.txt` reescrito, que la propia regla nombra, ni ninguna otra reescritura. `tools/comparar-alojamiento.ts` tampoco: «Los cuerpos no se comparan».
- **Caso concreto por comprobar:** Cloudflare tiene Email Address Obfuscation, que suele venir encendida, cambia los `mailto:` y añade un guion. El sitio publica un `mailto:` y la dirección como texto en cada Cita atribuida (`LineaDeRetirada.astro`; `BUZON_DE_PETICIONES` tiene valor en `src/lib/dominio.ts:65`). §8 no la menciona. No se ha comprobado si está encendida ni si actúa sobre este Worker. La portada no lleva ese enlace, así que la orden de §8 no lo vería.
- **Además:** Cloudflare enciende cosas sola, así que «tras tocar el panel» no es disparador suficiente.
- **Arreglo:** nombrar la ofuscación de correo en la regla, y sustituir «con la orden» por «comparando byte a byte `robots.txt`, la portada, una Cita atribuida y una Obra con las del artefacto desplegado, pedidas como navegador, tras tocar el panel y de forma periódica». Mientras no exista esa orden, decir que la comprobación es manual y parcial. Comprobación inmediata: pedir una Cita atribuida con `User-Agent` de navegador y buscar `cdn-cgi/l/email-protection` y `email-decode`.

### H2 · Media — «las copias comparten la caché de Vite» es falso
- **Espina (La publicación, en paralelo):** «Dentro de cada parte siguen en serie, porque las copias comparten la caché de Vite».
- **Realidad:** `tests/unit/ayuda/construir.ts` da a cada copia su `.astro`, `.vite` y `.vite-temp` (`CACHES_PROPIAS`), y explica que se serializa por otra cosa: «los proyectos temporales comparten los paquetes, y la preoptimización de dependencias de Vite escribe dentro de alguno de ellos». El comentario de `vitest.config.ts` está anticuado, y de ahí sale la frase.
- **Riesgo:** quien lea la espina verá que la caché ya está aislada y quitará `fileParallelism: false`.
- **Arreglo:** «…siguen en serie: cada copia tiene su caché, pero comparten los paquetes de `node_modules`, y Vite escribe dentro de alguno al preoptimizar». Corregir también el comentario de `vitest.config.ts`.

### H3 · Media — la prueba de `_redirects` no exige lo que la regla promete
- **Espina (AD-36):** «Una familia de rutas nueva entra con su regla 301 en el mismo cambio, y una prueba lo exige».
- **Realidad:** `tests/unit/alojamiento.test.ts` compara solo el primer segmento (`origen?.split('/')[1]`). Una familia nueva sin ninguna regla sí falla. Pero pasa en verde una familia paginada con solo `/x/:x`, o borrar `/autor/:autor/:pagina` u `/obra/:autor/:obra`. Esas rutas contestarían 307, justo lo que AD-36 dice impedir.
- **Arreglo:** ampliar la prueba para derivar de `src/pages` cada forma (`[...page]` da dos: sin página y con ella) y compararla con el número de segmentos de las reglas. Si no se hace ahora, la espina debe decir «una prueba exige la familia; cada profundidad, la revisa quien la añade».

### H4 · Media — la vuelta atrás tiene un segundo límite que la espina calla
- **Espina (Entorno operativo):** «volver es un cambio de DNS, acto de Héctor. **Solo hay vuelta atrás mientras `dist/` quepa en 1 GB**».
- **Realidad:** `DESPLIEGUE.md` §8: «GitHub puede no renovar su certificado (vence el 2027-03-16): después de esa fecha, la vuelta puede tardar lo que GitHub tarde en emitir otro». Faltan once semanas. El aplazado «Retirar GitHub Pages» solo se reabre por peso.
- **Relacionado:** `avisar` mira qué trabajo salió bien, no quién sirve el dominio. Si se vuelve por DNS con `DESPLEGAR_EN_CLOUDFLARE` todavía en `si`, espera a los dos despliegues pero manda aunque falle el de Pages. «El aviso […] espera al despliegue que sirve el dominio» solo vale si la variable se apaga después de volver; lo dice un comentario del flujo y no los pasos de §8.
- **Arreglo:** añadir «y con el certificado de GitHub vigente (vence el 2027-03-16)»; sumar esa fecha como segundo disparador del aplazado; y decir que volver son dos actos: el DNS y, después, apagar la variable.

### H5 · Media — «un fichero de pruebas se basta solo» está escrito sin alcance y choca con Playwright
- **Espina:** «obliga a toda prueba nueva: **un fichero de pruebas se basta solo** —no lee el `dist/` del repositorio, construye en su copia temporal…».
- **Realidad:** las pruebas de Playwright leen por diseño el `dist/` del repositorio (`playwright.config.ts`: `npm run build && node tests/servidor.mjs`), y la propia espina las regula dos párrafos antes. En `tests/unit` la regla se cumple hoy, pero nada la vigila; y «construye en su copia» no vale para las que no construyen.
- **Arreglo:** «toda prueba nueva **de Vitest** (`tests/unit`)»; «**si construye**, en su copia temporal»; y añadir «Playwright queda fuera: corre en local contra el `dist/` del repositorio». El CI lo hace fallar en la práctica, porque `pruebas` no construye antes: conviene decirlo como puerta real.

## Hallazgos menores

- **H6 · Media-baja. La credencial.** «La credencial del CI despliega el sitio y nada más» es una regla de uso, no un límite del token. §8 la crea con la plantilla «Edit Cloudflare Workers» para la cuenta entera, la misma del receptor: por alcance podría sobrescribir también ese Worker. Ninguna prueba lo vigila. Arreglo: decirlo, y fijar en `alojamiento.test.ts` que el secreto solo aparece en `desplegar-cloudflare` y que su única orden usa `alojamiento/wrangler.toml`.
- **H7 · Baja. Resto anterior.** «La unidad de fusión de la v8» aún cuenta la Historia 24.2 como «el peso de `dist/` […] en cuanto Héctor dé los valores del aviso y del tope […] no se acerca al techo del alojamiento sin aviso». Es historia cerrada y su tope ya no existe. Arreglo: marcarla como cumplida y remitir a «Techos del alojamiento».
- **H8 · Baja. AD-14.** «D1 cuenta las filas leídas por cuenta y al día» sigue en presente y sin matiz; en el plan de pago la cuenta es mensual. Arreglo: «(cuota del plan gratuito, que las constantes conservan: Entorno operativo)».
- **H9 · Baja. Constantes de D1.** Sus comentarios en `umbrales.ts` dicen «Si el proyecto pasa al plan de pago, cambia aquí». Ya pasó, y la espina decide lo contrario. Arreglo fuera de la espina: poner los comentarios al día.
- **H10 · Baja. Cifra.** «`dist/` llevaba 52.284 ficheros» es lo juzgado; `dist/` entero traía 52.289 (`DESPLIEGUE.md` §1). Arreglo: añadir «sin lo que rota».
- **H11 · Baja. Los 25 MiB por fichero.** La espina los nombra, pero ningún paso los juzga: un fichero mayor falla al desplegar. Arreglo: decir que ese límite no tiene puerta.
- **H12 · Baja. AD-9.** «nunca el de la vuelta atrás» deja de valer si se ejerce la vuelta atrás. Arreglo: «el del alojamiento que sirva el dominio ese día».
- **H13 · Baja. Jornada.** AD-9 mantiene que el veredicto no depende de la jornada; `tools/lib/peso.ts` declara una excepción de unos bytes por el índice de Pagefind. No cambia el recuento medido en octubre. Basta con nombrarla.

## Documentos que la v9.3 deja contradichos

- `AGENTS.md:28`: «La mudanza a Cloudflare Workers está preparada y apagada». Es falso desde el 2026-12-28, y es lo primero que lee un agente.
- `DESPLIEGUE.md` §1, «El techo de caché»: razona en presente contra poner Cloudflare delante. §8 conserva «Falta además pasar NFR-7» y «Pendiente: poner al día la espina».

## Comprobado y correcto

- Los dos despliegues tienen `needs: [construir, pruebas]`, sin función de estado en el `if`; suben el mismo artefacto sin reconstruir. `astro check` va dentro de `construir`.
- Cuatro partes con `--shard`; Vitest reparte los ficheros. `publicacion.test.ts` exige partes sin huecos.
- El despliegue en Pages se salta por encima de 1.000.000.000 bytes y no frena Cloudflare; una prueba iguala la cifra del flujo y la de `umbrales.ts`.
- `alojamiento/wrangler.toml` no declara `main` ni ruta; lo segundo tiene prueba. Lo primero no.
- `_headers` conserva `max-age=600`; `.assetsignore` excluye `CNAME`; los tres ficheros se copian a `dist/` al desplegar.
- Aviso 80.000, tope 95.000 y techo 100.000 en `umbrales.ts`, con el mismo estado de «propuestos». Pasar el tope sale con 1; el peso solo avisa.
- 1 GB menos 919.207.523 bytes son 77 MiB. Las estimaciones de 18.700 y 22.100 Citas cuadran con unos 4,4–4,5 ficheros por Cita.
- Las tres cuotas de D1 siguen en los valores del plan gratuito.

## No comprobado

- Los tiempos de CI (26 y 31 minutos), por no consultar nada remoto.
- El estado del panel de Cloudflare y el alcance real del token.
- La independencia entre ficheros de prueba se juzgó leyendo, no ejecutándolos por separado. La primera copia de cada parte descarga las fuentes de la red.
