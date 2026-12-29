# Revisión adversaria de la espina v9.3 — 2026-12-29

**Alcance:** el cambio v9.3 sin commitear de `ARCHITECTURE-SPINE.md` (AD-6, AD-9, AD-12, AD-14, AD-16, AD-20, AD-27, AD-36, Entorno operativo, Deferred), contrastado con `publicar.yml`, `alojamiento/`, `tests/unit/ayuda/construir.ts`, `tests/unit/alojamiento.test.ts`, `tests/unit/publicacion.test.ts`, `tools/comparar-alojamiento.ts` y `DESPLIEGUE.md` §8.
**Método:** lectura. Sin build, sin suite y sin consultar nada remoto; lo que depende del estado del panel o de la conducta de un tercero va marcado «sin comprobar».

## Veredicto: CONCERNS

AD-36 fija bien lo principal: un artefacto, sin código en el borde, configuración en `alojamiento/`. No hay ningún crítico. Quedan tres huecos altos: la vuelta atrás puede congelarse con el flujo en verde, el aviso pierde rangos de commits y la comprobación del borde no mira lo que el AD dice que mira. Todos se cierran con una frase y, en su caso, unas líneas de flujo o de prueba.

## Altos

### 1. Tras volver a GitHub Pages, el sitio en vivo puede congelarse en verde
- **Par de actos.** A: Héctor devuelve el DNS a GitHub Pages siguiendo §8, que solo pide «DNS only». B: una siembra posterior lleva `dist/` por encima de 1 GB; quedan unos 77 MiB, una o dos tandas.
- **Qué pasa.** `desplegar` se salta por `cabe=no`, el flujo sale verde y Cloudflare publica una copia que nadie ve. El dominio sirve lo viejo y la Cita del Día se para (AD-12).
- **Antes incluso de B.** Con `DESPLEGAR_EN_CLOUDFLARE` todavía en `si`, `avisar` sigue a Cloudflare y no al alojamiento que sirve el dominio, contra lo que dice Entorno operativo. AD-9 fecha además las jornadas por ese mismo trabajo.
- **Causa.** «Quién sirve el dominio» tiene dos dueños, el DNS y la variable, y solo un comentario del flujo los relaciona. Los pasos de §8 no nombran la variable.
- **Cierre (Entorno operativo).** «Qué alojamiento sirve el dominio lo dice al flujo la variable `DESPLEGAR_EN_CLOUDFLARE`: volver atrás es el cambio de DNS **y después** apagarla, en el mismo acto. Con ella apagada, no caber en 1 GB rompe la publicación en vez de saltarse.» En el flujo, el paso «Comprobar si cabe» sale con 1 si no cabe y la variable no es `si`. En §8, el paso que falta. AD-9: la jornada es la del trabajo que sirve el dominio, no un nombre fijo.

### 2. Un push cuya publicación no llega a término no se avisa nunca
- **Par de historias.** Dos fusiones seguidas, cada una correcta, y la publicación tarda unos 31 minutos.
- **Qué pasa.** El grupo `publicar` conserva una sola ejecución en espera. Si llega otra —un push, la diaria o una manual—, la que esperaba se cancela. La siguiente sí despliega su contenido, pero avisa solo desde su propio `github.event.before`; la diaria y la manual no llevan `--desde`. El rango cancelado se pierde. Pasa igual con un push en rojo que se arregla con otro: su `before` es el commit fallido.
- **AD roto.** AD-27: se anuncia toda ruta cuyo estado cambió. Es anterior a la v9.3, pero la v9.3 describe la publicación y su espera, y es donde toca cerrarlo.
- **Cierre (AD-27).** «El rango del aviso va del último commit **desplegado con éxito** al que se despliega, sea cual sea el disparador; nunca del `before` del push.» En el flujo: `gh run list --workflow publicar.yml --status success` da ese `headSha` (exige `actions: read` en ese trabajo). Con el mismo commit no hay rango y se avisa solo la portada, como hoy.
- **Matiz.** `avisar` lleva `continue-on-error`: un aviso fallido cuenta como ejecución con éxito, y ese rango se pierde. Se acepta, como hoy.

### 3. La comprobación del borde no comprueba lo que AD-36 promete
- **Par de historias.** Una enciende o hereda un ajuste de zona. Otra pinta contenido que ese ajuste reescribe. Las dos cumplen el AD y pasan la orden de §8.
- **Qué pasa.** La orden de §8 solo busca `cloudflareinsights` en la portada: no ve un `robots.txt` reescrito, que AD-36 nombra. Tampoco lo ve `comparar-alojamiento.ts`, que compara código, destino y tipo, no cuerpos.
- **Caso concreto.** `LineaDeRetirada.astro` publica `mailto:` y dirección en cada Cita atribuida. La ofuscación de correo de Cloudflare (Email Address Obfuscation) reescribe ese enlace e inyecta un guion, y la portada no lleva ninguno. Rompería AD-20 y dejaría el canal de AD-35, que es «sin guion», dependiendo de JavaScript. Ni la espina ni §8 lo nombran. **Sin comprobar:** si está encendida en la zona —suele venir de serie— y si actúa sobre respuestas de un Worker.
- **Cierre (AD-36).** «La comprobación compara **cuerpos**: `robots.txt`, la portada y una Cita atribuida, pedidos como navegador, en el dominio y en `workers.dev`, que no pasa por la zona; tienen que ser idénticos.» Son tres `diff <(curl …) <(curl …)` en §8, válidos porque los dos sirven la misma versión. Añadir la ofuscación de correo a la lista de lo desactivado.

## Medios

### 4. «Una prueba lo exige» solo mira el primer segmento de la ruta
- **Par de historias.** A pagina `/obras/`, un aplazado con disparador propio. B confía en la prueba de AD-36.
- **Qué pasa.** `alojamiento.test.ts` compara `ruta.split('/')[0]`: `/obras` ya tiene regla, la prueba sigue verde y `/obras/2` contesta 307. Igual con cualquier subruta nueva bajo `autor`, `obra` o `tema`.
- **Segundo choque: redirigir una Obra fusionada (Deferred).** Una historia lo pondría en `_redirects`; otra, en `redirects` de Astro, que en un sitio estático sale como HTML con 200 y no como 301. La primera choca con la prueba, que exige `destino = origen + '/'`, y la vuelta atrás no la serviría.
- **Cierre.** AD-36: «Toda **forma** de ruta con página —también la paginada— entra con su regla 301». La prueba deriva la forma entera de cada `.astro` (`[x]` → un marcador, `[...page]` → con página y sin ella). En el aplazado: «cuando se construya, va en `alojamiento/_redirects`; GitHub Pages dará 404 en esas rutas, a sabiendas».

### 5. La configuración del alojamiento tiene una lista en el flujo y otra puerta en `public/`
- **Par de historias.** A añade un fichero a `alojamiento/`, como manda el AD. B pone un `_headers` en `public/`, donde lo esperan las guías de Cloudflare.
- **Qué pasa.** El flujo copia tres ficheros por su nombre, así que el de A no se despliega. El de B lo pisa el `cp`. Ninguno avisa.
- **Cierre (AD-36).** «Ni `public/` ni el build emiten `_headers`, `_redirects` ni `.assetsignore`.» Dos aserciones en `alojamiento.test.ts`: que no existan en `public/` y que todo fichero de `alojamiento/`, salvo `wrangler.toml`, figure en el paso «Preparar dist/».

### 6. La credencial se describe por lo que se usa, no por lo que puede
- AD-36 dice que «despliega el sitio y nada más» y que no tiene permiso de zona. `DESPLIEGUE.md` §8 la crea con la plantilla «Edit Cloudflare Workers», que da escritura sobre **todo** Worker de la cuenta, el receptor incluido, y que de serie trae rutas de zona. **Sin comprobar** qué permisos tiene el token real.
- Una historia que despliegue `medicion/` desde Actions funcionaría a la primera, contra AD-14.
- **Cierre.** «Puede tocar el receptor; no lo toca porque el flujo no la usa para eso», y una aserción: `publicar.yml` invoca `wrangler` una sola vez, con `--config alojamiento/wrangler.toml`.

### 7. Dos maneras de revertir el sitio
- La espina revierte volviendo a desplegar un commit anterior (~31 min). Cloudflare ofrece además volver a una versión anterior desde el panel, en segundos. Quien use la segunda verá su reversión deshecha por la reconstrucción de las 05:15, y si el fallo era de vocabulario, con el receptor ya revertido (AD-14, orden inverso).
- Parecido: repetir una ejecución antigua de Actions despliega su commit viejo sobre el actual.
- **Cierre (Entorno operativo).** «Revertir es un commit en la principal. Volver de versión en el panel es un parche hasta la siguiente publicación, y nunca basta para revertir el receptor.»

## Bajos

- **AD-6, «Solo ocurre cuando cambia el vocabulario».** Vale para el fichero de medición. Los guiones y estilos con huella de `/_astro/` tienen la misma ventana de 10 minutos en cualquier despliegue que los cambie. Basta con «para la medición, solo…».
- **Dos medidas de 1 GB.** El flujo suma `dist/` entero; `npm run build`, sin lo que rota con la jornada. Cerca del techo pueden discrepar en unos cientos de KB: el trabajo se salta sin que el build haya avisado. Se acepta; basta saber que manda el flujo.

## Atacado y sostenido

- **Pruebas repartidas.** Ninguna prueba unitaria lee el `dist/` del repositorio; en el CI la regla se vigila sola, porque el trabajo `pruebas` no lo construye. Las fuentes las descarga la primera copia de cada máquina y `enlazarDependencias` crea su carpeta. La lista de partes está probada sin huecos.
- **Despliegue a medias.** Que un alojamiento falle y el otro no deja dos versiones durante un rato, pero el dominio sirve una sola y el aviso espera a Cloudflare.
- **Dos construcciones distintas.** Los dos trabajos bajan el mismo artefacto y una prueba veda construir en el de Cloudflare.
- **La cifra de 1 GB del flujo** repite la de `umbrales.ts`, pero una prueba las ata. **La versión de `wrangler`**, también.
- **AD-12, AD-14 y AD-16.** El veredicto de ficheros sigue sin depender de la jornada; las cuotas de D1 y la deuda de las Tarjetas quedan declaradas, con dueño y disparador.

## Descartado por teórico

Caída simultánea de los dos proveedores, límites de reglas de `_redirects` (16 reglas hoy), propagación gradual entre centros de datos y rotación automática del token.
