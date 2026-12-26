import { afterEach, describe, expect, it } from 'vitest';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { RAIZ } from './ayuda/construir.js';
import {
  acortarAmbitos,
  ambitosDe,
  crearMinificador,
  minificarGuiones,
  nombresCortos,
} from '../../tools/lib/adelgazar.ts';

const ejecutar = promisify(execFile);

describe('los nombres cortos de los ámbitos', () => {
  it('no dependen del orden en que se encuentran', () => {
    const uno = nombresCortos(['bbbbbbbb', 'aaaaaaaa'], new Set());
    expect(uno).toEqual(nombresCortos(['aaaaaaaa', 'bbbbbbbb', 'aaaaaaaa'], new Set()));
    expect([...uno]).toEqual([['aaaaaaaa', '_0'], ['bbbbbbbb', '_1']]);
  });

  it('con cientos de ámbitos siguen siendo distintos y válidos como atributo y selector', () => {
    const muchos = Array.from({ length: 500 }, (_, i) => `c${String(i).padStart(7, '0')}`);
    const nombres = [...nombresCortos(muchos, new Set()).values()];
    expect(new Set(nombres).size).toBe(500);
    for (const nombre of nombres) expect(nombre).toMatch(/^_[a-z0-9]+$/u);
  });

  it('cambian igual en el marcado y en la hoja, y respetan los intocables', () => {
    const html =
      '<style>.a[data-astro-cid-aaaaaaaa]{color:red}.b[data-astro-cid-bbbbbbbb]{top:0}</style>' +
      '<p class="a" data-astro-cid-aaaaaaaa>x</p><h2 data-astro-cid-bbbbbbbb="true">y</h2>';
    const nombres = nombresCortos(ambitosDe(html), new Set(['bbbbbbbb']));
    expect(acortarAmbitos(html, nombres)).toBe(
      '<style>.a[_0]{color:red}.b[data-astro-cid-bbbbbbbb]{top:0}</style>' +
        '<p class="a" _0>x</p><h2 data-astro-cid-bbbbbbbb="true">y</h2>',
    );
  });
});

describe('los guiones en línea', () => {
  const minificar = crearMinificador();

  it('se minifican sin tocar los nombres globales, los datos ni los externos', () => {
    const datos = '<script type="application/ld+json">{ "name":  "x" }</script>';
    const externo = '<script src="/medicion/1.js" defer></script>';
    const plantilla = '<script type="text/plain">const  a  =  1;</script>';
    const html = `${datos}${externo}${plantilla}<script>(function () {\n  const larga = document.title;\n  __medir(larga, larga);\n})();</script>`;
    const salida = minificarGuiones(html, minificar);
    expect(salida.startsWith(`${datos}${externo}${plantilla}<script>`)).toBe(true);
    expect(salida).toContain('__medir(');
    expect(salida).not.toContain('larga');
    expect(salida.length).toBeLessThan(html.length);
  });

  it('hacen lo mismo que antes, con acentos y con un cierre de etiqueta dentro de un texto', () => {
    const guion = 'const saludo = "Año «ñ» <\\/script>";\nvar resultado = [saludo, 1 + 1];';
    const salida = minificar(guion);
    expect(salida).not.toMatch(/<\/script/iu);
    expect(salida).toContain('Año «ñ»');
    const valorDe = (codigo: string): unknown => new Function(`${codigo};return resultado;`)();
    expect(valorDe(salida)).toEqual(valorDe(guion));
  });

  it('uno que no se deja analizar lanza', () => {
    expect(() => minificar('const = ;')).toThrow();
  });
});

describe('el paso de npm run build', () => {
  const temporales: string[] = [];
  afterEach(async () => {
    await Promise.all(temporales.splice(0).map((ruta) => rm(ruta, { recursive: true, force: true })));
  });

  async function sitio(ficheros: Record<string, string>): Promise<string> {
    const raiz = await mkdtemp(join(tmpdir(), 'sabiduria-adelgazar-'));
    temporales.push(raiz);
    await mkdir(join(raiz, 'dist'));
    await Promise.all(Object.entries(ficheros).map(([nombre, texto]) => writeFile(join(raiz, 'dist', nombre), texto)));
    return raiz;
  }

  const correr = (cwd: string): Promise<{ stdout: string; stderr: string }> =>
    ejecutar(join(RAIZ, 'node_modules', '.bin', 'tsx'), [join(RAIZ, 'integraciones', 'adelgazar.ts')], { cwd });

  it('no toca una hoja aparte ni los nombres que ella usa, y repetirlo no cambia nada', async () => {
    const hoja = '.x[data-astro-cid-bbbbbbbb]{top:0}';
    const raiz = await sitio({
      'a.html': '<p data-astro-cid-aaaaaaaa data-astro-cid-bbbbbbbb>x</p>',
      'hoja.css': hoja,
    });
    expect((await correr(raiz)).stdout).toContain('Páginas adelgazadas: 1 de 1');
    const pagina = await readFile(join(raiz, 'dist/a.html'), 'utf8');
    expect(pagina).toBe('<p _0 data-astro-cid-bbbbbbbb>x</p>');
    expect(await readFile(join(raiz, 'dist/hoja.css'), 'utf8')).toBe(hoja);
    expect((await correr(raiz)).stdout).toContain('Páginas adelgazadas: 0 de 1');
  });

  it('con un guion roto sale con 1, nombra la página y no escribe ninguna', async () => {
    const buena = '<p data-astro-cid-aaaaaaaa>x</p>';
    const raiz = await sitio({ 'a.html': buena, 'rota.html': '<script>const = ;</script>' });
    await expect(correr(raiz)).rejects.toMatchObject({ code: 1, stderr: expect.stringContaining('rota.html') });
    expect(await readFile(join(raiz, 'dist/a.html'), 'utf8')).toBe(buena);
  });

  it('sin páginas sale con 1', async () => {
    await expect(correr(await sitio({}))).rejects.toMatchObject({ code: 1 });
  });
});
