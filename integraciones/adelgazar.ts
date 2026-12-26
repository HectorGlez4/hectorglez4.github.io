/**
 * El paso de `npm run build` que adelgaza las páginas, entre Astro y Pagefind.
 *
 * Como `integraciones/peso.ts`, vive aquí sin ser una integración de Astro: `astro build` a secas
 * deja las páginas como Astro las escribe, que es lo que leen las pruebas de `dist/`, y solo la
 * orden que publica las adelgaza. Qué se quita y por qué, en `tools/lib/adelgazar.ts`.
 *
 * Dos pasadas: la primera comprueba que todo guion se deja analizar y no escribe, así que si uno
 * falla sale con 1 y `dist/` se queda como estaba. Las páginas no se guardan en memoria entre
 * las dos: juntas pasan de 600 MB. No usa la red.
 */

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import {
  acortarAmbitos,
  ambitosDe,
  crearMinificador,
  minificarGuiones,
  nombresCortos,
} from '../tools/lib/adelgazar.ts';
import { milesEnEspañol } from '../src/lib/formato.ts';

/** Los ficheros de texto donde un guion o una hoja podrían nombrar un ámbito. */
const CON_AMBITOS = /\.(?:css|js|mjs|json|svg)$/u;

/** Cuántos ficheros se leen o escriben a la vez: miles juntos agotan los descriptores. */
const A_LA_VEZ = 64;

async function porTandas(rutas: readonly string[], hacer: (ruta: string) => Promise<void>): Promise<void> {
  for (let i = 0; i < rutas.length; i += A_LA_VEZ) {
    await Promise.all(rutas.slice(i, i + A_LA_VEZ).map(hacer));
  }
}

async function adelgazar(dist: string): Promise<string> {
  const rutas = (await readdir(dist, { withFileTypes: true, recursive: true }))
    .filter((entrada) => entrada.isFile())
    .map((entrada) => join(entrada.parentPath, entrada.name));
  const paginas = rutas.filter((ruta) => ruta.endsWith('.html'));
  if (paginas.length === 0) throw new Error('no hay ninguna página en dist/');

  const intocables = new Set<string>();
  await porTandas(rutas.filter((ruta) => CON_AMBITOS.test(ruta)), async (ruta) => {
    for (const ambito of ambitosDe(await readFile(ruta, 'utf8'))) intocables.add(ambito);
  });

  // Primera pasada: qué ámbitos hay y que todo guion se deja minificar. No escribe.
  const minificar = crearMinificador();
  const ambitos = new Set<string>();
  await porTandas(paginas, async (ruta) => {
    const html = await readFile(ruta, 'utf8');
    for (const ambito of ambitosDe(html)) ambitos.add(ambito);
    try {
      minificarGuiones(html, minificar);
    } catch (error) {
      throw new Error(`${relative(dist, ruta)}: ${(error as Error).message}`);
    }
  });

  const nombres = nombresCortos(ambitos, intocables);
  let quitados = 0;
  let cambiadas = 0;
  await porTandas(paginas, async (ruta) => {
    const html = await readFile(ruta, 'utf8');
    const delgada = acortarAmbitos(minificarGuiones(html, minificar), nombres);
    if (delgada === html) return;
    await writeFile(ruta, delgada);
    quitados += Buffer.byteLength(html) - Buffer.byteLength(delgada);
    cambiadas += 1;
  });
  return `Páginas adelgazadas: ${milesEnEspañol(cambiadas)} de ${milesEnEspañol(paginas.length)}, ${milesEnEspañol(quitados)} bytes menos.`;
}

try {
  console.log(await adelgazar(resolve('dist')));
} catch (error) {
  console.error(`No se pudieron adelgazar las páginas: ${(error as Error).message}`);
  process.exitCode = 1;
}
