/**
 * Lo que se le quita a una página ya construida sin cambiar lo que se ve ni lo que hace.
 *
 * `dist/` tiene un tope (`TOPE_DE_PESO_DE_DIST`) y tres cuartas partes de su peso son HTML. Dos
 * cosas se repetían en cada página sin servir a nadie: el nombre largo con que Astro marca el
 * ámbito de cada componente (`data-astro-cid-qwvhkjnn`, unas 280 veces por página) y los guiones
 * `is:inline`, que Astro no minifica. Aquí se acorta lo primero y se minifica lo segundo.
 *
 * **Un nombre que aparezca en un fichero que no es HTML no se acorta.** Una hoja de `/_astro/`
 * lleva en su nombre el resumen de su contenido original y el navegador la guarda en caché: si
 * se reescribiera sin cambiar de nombre, una página nueva podría juntarse con la hoja vieja y
 * pintarse sin estilo. Así, cada página lleva dentro todo lo que sus nombres cortos necesitan, y
 * por eso pueden cambiar de una construcción a otra.
 *
 * Puro (AD-5): recibe texto y devuelve texto. Recorre y escribe `integraciones/adelgazar.ts`.
 */

import { transformSync } from 'esbuild';

const AMBITO = /data-astro-cid-([a-z0-9]+)/gu;

/** Los ámbitos que nombra un texto, sin repetir. */
export function ambitosDe(texto: string): Set<string> {
  return new Set([...texto.matchAll(AMBITO)].map((m) => m[1]!));
}

/**
 * Un nombre corto por ámbito, salvo para los `intocables`. En orden alfabético, para que dos
 * construcciones del mismo commit den los mismos nombres (AD-12). El guion bajo los separa de
 * todo atributo de HTML y los hace válidos en un selector aunque sigan con una cifra.
 */
export function nombresCortos(ambitos: Iterable<string>, intocables: ReadonlySet<string>): Map<string, string> {
  const acortables = [...new Set(ambitos)].filter((a) => !intocables.has(a)).sort();
  return new Map(acortables.map((ambito, i) => [ambito, `_${i.toString(36)}`]));
}

/** El HTML con cada ámbito del mapa por su nombre corto; el que no está en el mapa se queda. */
export function acortarAmbitos(html: string, nombres: ReadonlyMap<string, string>): string {
  return html.replace(AMBITO, (entero, ambito: string) => nombres.get(ambito) ?? entero);
}

/**
 * Un minificador que recuerda lo que ya hizo: el mismo guion va en miles de páginas. Un guion que
 * no se deja analizar lanza, y con él se para la construcción: publicarlo sería publicarlo roto.
 */
export function crearMinificador(): (guion: string) => string {
  const hechos = new Map<string, string>();
  return (guion) => {
    const hecho = hechos.get(guion);
    if (hecho !== undefined) return hecho;
    // `esnext`: solo se comprime, no se traduce a otra versión del lenguaje.
    const codigo = transformSync(guion, { minify: true, target: 'esnext', charset: 'utf8' }).code.trim();
    if (/<\/script/iu.test(codigo)) throw new Error('un guion minificado cerraría su propia etiqueta');
    const corto = Buffer.byteLength(codigo) < Buffer.byteLength(guion) ? codigo : guion;
    hechos.set(guion, corto);
    return corto;
  };
}

const GUION = /(<script\b([^>]*)>)([\s\S]*?)(<\/script\s*>)/giu;

/** Si un `<script>` con estos atributos lleva dentro JavaScript: ni `src`, ni un tipo de datos. */
function esGuionEnLinea(atributos: string): boolean {
  if (/(?:^|\s)src\s*=/iu.test(atributos)) return false;
  const tipo = /(?:^|\s)type\s*=\s*["']?([^"'\s>]*)/iu.exec(atributos)?.[1]?.toLowerCase();
  return tipo === undefined || tipo === '' || tipo === 'module' || tipo === 'text/javascript';
}

/** El HTML con sus guiones en línea minificados; los datos estructurados se quedan como están. */
export function minificarGuiones(html: string, minificar: (guion: string) => string): string {
  return html.replace(GUION, (entero, apertura: string, atributos: string, cuerpo: string, cierre: string) =>
    cuerpo.trim() === '' || !esGuionEnLinea(atributos) ? entero : `${apertura}${minificar(cuerpo)}${cierre}`,
  );
}
