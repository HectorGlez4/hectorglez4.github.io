import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse as parsearYaml } from 'yaml';
import { TECHO_DE_PESO_DE_GITHUB_PAGES } from '../../src/lib/umbrales.ts';
import { WRANGLER } from '../../tools/lib/medicion.ts';

const RAIZ = resolve(import.meta.dirname, '../..');
const leer = (ruta: string) => readFileSync(resolve(RAIZ, ruta), 'utf8');

describe('El sitio en Cloudflare (DESPLIEGUE.md §8)', () => {
  const reglas = leer('alojamiento/_redirects')
    .split('\n')
    .filter((linea) => linea !== '' && !linea.startsWith('#'))
    .map((linea) => linea.split(' '));

  it('cada regla lleva a la misma ruta con barra, y con 301', () => {
    expect(reglas.length).toBeGreaterThan(0);
    for (const [origen, destino, codigo] of reglas) {
      expect(destino).toBe(`${origen}/`);
      expect(codigo).toBe('301');
    }
  });

  it('toda familia de páginas de src/pages tiene su regla: sin ella Cloudflare contesta 307', () => {
    const familias = readdirSync(resolve(RAIZ, 'src/pages'), { recursive: true, encoding: 'utf8' })
      .filter((ruta) => ruta.endsWith('.astro') && !['index.astro', '404.astro'].includes(ruta))
      .map((ruta) => (ruta.split(/[\\/]/u)[0] as string).replace(/\.astro$/u, ''));
    expect(familias).toContain('cita');
    const conRegla = new Set(reglas.map(([origen]) => origen?.split('/')[1]));
    expect(familias.filter((familia) => !conRegla.has(familia))).toEqual([]);
  });

  const { jobs } = parsearYaml(leer('.github/workflows/publicar.yml')) as {
    jobs: Record<
      string,
      { if?: string; needs?: string | string[]; outputs?: Record<string, string>; steps: { id?: string; run?: string }[] }
    >;
  };

  it('el trabajo sube el artefacto construido, y los buscadores se avisan si salió bien', () => {
    const trabajo = jobs['desplegar-cloudflare'];
    expect(trabajo?.if).toBe("vars.DESPLEGAR_EN_CLOUDFLARE == 'si'");
    expect(trabajo?.needs).toEqual(['construir', 'pruebas']);
    const ordenes = (trabajo?.steps ?? []).map((paso) => paso.run ?? '').join('\n');
    expect(ordenes).toContain(WRANGLER);
    expect(ordenes).not.toMatch(/npm run build|astro build/u);
    expect(jobs.avisar?.needs).toEqual(['desplegar', 'desplegar-cloudflare']);
    expect(jobs.avisar?.if).toContain("needs.desplegar-cloudflare.result == 'success' ||");
  });

  it('GitHub Pages se despliega solo mientras el sitio quepa, con el techo de umbrales.ts, y Cloudflare no espera', () => {
    const paso = jobs.construir?.steps.find(({ id }) => id === 'github-pages');
    expect(paso?.run).toContain(`-le ${TECHO_DE_PESO_DE_GITHUB_PAGES} ]`);
    expect(jobs.construir?.outputs?.['cabe-en-github-pages']).toBe('${{ steps.github-pages.outputs.cabe }}');
    expect(jobs.desplegar?.if).toBe("needs.construir.outputs.cabe-en-github-pages == 'si'");
  });

  it('la ruta del dominio no se declara en wrangler.toml: el token de GitHub no puede tocarla', () => {
    expect(leer('alojamiento/wrangler.toml')).not.toMatch(/^\s*(?:routes?\s*=|\[\[routes)/mu);
  });
});
