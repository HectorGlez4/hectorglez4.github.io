/**
 * ¿Responde otro alojamiento igual que el sitio en vivo? Solo lee: pide las mismas rutas a los
 * dos y enseña las diferencias. Es la comprobación previa a mover el DNS (DESPLIEGUE.md §8).
 *
 *   npx tsx tools/comparar-alojamiento.ts <base candidata> [--referencia <base>] [--muestra <n>]
 *
 * Compara el código, el destino de la redirección y el tipo de contenido. La muestra sale del
 * sitemap de la candidata, repartida por familia, cada URL con barra y sin ella. Los cuerpos no
 * se comparan: dos construcciones de días distintos difieren en la Cita del Día.
 *
 * Sale con 0 si todo coincide, con 1 si algo difiere o no se pudo leer, y con 2 si la
 * invocación no vale.
 */
import { parseArgs } from 'node:util';
import { SITIO } from '../src/lib/dominio.ts';

// `/index.html` y `/404.html` no están: Cloudflare los redirige a su forma limpia y nada los enlaza.
const FIJAS = [
  '/', '/no-existe/', '/cita/no-existe/', '/rss.xml', '/robots.txt',
  '/sitemap-index.xml', '/favicon.svg', '/pagefind/pagefind.js', '/buscar', '/buscar/?q=vida',
  '/buscar?q=vida', '/kit/', '/lote/',
];
const A_LA_VEZ = 12;

function salirPorUso(motivo: string): never {
  process.stderr.write(
    `${motivo}\nUso: npx tsx tools/comparar-alojamiento.ts <base> [--referencia <base>] [--muestra <n>]\n`,
  );
  process.exit(2);
}

function leerArgumentos() {
  try {
    return parseArgs({
      allowPositionals: true,
      options: { referencia: { type: 'string', default: SITIO }, muestra: { type: 'string', default: '20' } },
    });
  } catch (fallo) {
    return salirPorUso(fallo instanceof Error ? fallo.message : String(fallo));
  }
}

function origenDe(texto: string): string {
  if (!/^https?:\/\//u.test(texto) || !URL.canParse(texto)) salirPorUso(`«${texto}» no es una dirección http(s).`);
  return new URL(texto).origin;
}

const { values, positionals } = leerArgumentos();
if (positionals.length !== 1) salirPorUso('Hace falta una base, y solo una.');
const candidata = origenDe(positionals[0] as string);
const referencia = origenDe(values.referencia as string);
const muestra = Number(values.muestra);
if (!Number.isInteger(muestra) || muestra < 1) salirPorUso('--muestra es un entero positivo.');

/** Lo que se compara de una respuesta. El destino, sin su origen: es lo único que debe cambiar. */
async function respuestaDe(base: string, ruta: string): Promise<string> {
  const respuesta = await fetch(base + ruta, { redirect: 'manual', signal: AbortSignal.timeout(30_000) });
  await respuesta.body?.cancel();
  const destino = respuesta.headers.get('location');
  if (destino !== null) {
    const url = new URL(destino, base + ruta);
    return `${respuesta.status} → ${url.origin === base ? '' : url.origin}${url.pathname}${url.search}`;
  }
  const tipo = (respuesta.headers.get('content-type') ?? 'sin tipo').split(';')[0]?.trim();
  return `${respuesta.status} ${tipo === 'text/javascript' ? 'application/javascript' : tipo}`;
}

/** `cuantas` elementos repartidos por toda la lista. */
function repartidas(rutas: readonly string[], cuantas: number): string[] {
  if (rutas.length <= cuantas) return [...rutas];
  return Array.from({ length: cuantas }, (_, i) => rutas[Math.floor((i * rutas.length) / cuantas)] as string);
}

try {
  const respuesta = await fetch(`${candidata}/sitemap-0.xml`);
  if (!respuesta.ok) throw new Error(`${candidata}/sitemap-0.xml contesta ${respuesta.status}`);
  const rutas = [...(await respuesta.text()).matchAll(/<loc>([^<]+)<\/loc>/gu)].map((m) => new URL(m[1] as string).pathname);
  if (rutas.length === 0) throw new Error('el sitemap de la candidata no trae ninguna URL');

  const familias = Map.groupBy(rutas, (ruta) => `${ruta.split('/')[1]}/${ruta.split('/').length}`);
  const deMuestra = [...familias.values()].flatMap((familia) => repartidas(familia, muestra));
  const pendientes = [
    ...new Set([...FIJAS, ...deMuestra.flatMap((ruta) => (ruta === '/' ? [ruta] : [ruta, ruta.replace(/\/$/u, '')]))]),
  ];
  const total = pendientes.length;
  const diferencias: string[] = [];
  await Promise.all(
    Array.from({ length: A_LA_VEZ }, async () => {
      for (let ruta = pendientes.shift(); ruta !== undefined; ruta = pendientes.shift()) {
        const [hoy, nueva] = await Promise.all([respuestaDe(referencia, ruta), respuestaDe(candidata, ruta)]);
        if (hoy !== nueva) diferencias.push(`${ruta}\n    ${referencia}: ${hoy}\n    ${candidata}: ${nueva}`);
      }
    }),
  );
  process.stdout.write(
    `${total} rutas de ${familias.size} familias; ${rutas.length} URL en el sitemap de la candidata.\n` +
      (diferencias.length === 0 ? 'Todas responden igual.\n' : `${diferencias.length} difieren:\n${diferencias.sort().join('\n')}\n`),
  );
  if (diferencias.length > 0) process.exitCode = 1;
} catch (fallo) {
  process.stderr.write(`No se pudo comparar: ${fallo instanceof Error ? fallo.message : String(fallo)}\n`);
  process.exitCode = 1;
}
