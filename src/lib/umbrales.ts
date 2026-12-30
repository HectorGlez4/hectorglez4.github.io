/**
 * AD-9 — Los umbrales son configuración con nombre.
 *
 * Ningún literal numérico de regla de negocio aparece fuera de este módulo. Lo que
 * impide es concreto: que un umbral viva como literal en tres sitios y una revisión
 * futura cambie dos de ellos.
 *
 * Ojo con lo que AD-9 **no** cierra: que el número tenga nombre no dice quién lo aplica.
 * De eso se ocupa AD-11 y su dueño único del conjunto publicable, `publicado.ts`.
 */

/**
 * Citas publicadas que necesita un Tema para publicarse — FR-6.
 *
 * Por debajo de esto un Tema es una página con cuatro entradas, que ni ayuda al visitante
 * ni sostiene una consulta de buscador.
 */
export const MIN_CITAS_POR_TEMA = 15;

/**
 * Longitud máxima de una Cita para ofrecer Imagen — FR-10, UX-DR19.
 *
 * Por encima, el texto no cabe en la imagen sin bajar de un tamaño legible, y recortarlo
 * está prohibido: la acción no se ofrece.
 */
export const MAX_CARACTERES_IMAGEN = 300;

/**
 * Longitud máxima del pasaje de una Cita, en puntos de código — Historia 31.1, AD-30.
 *
 * El pasaje es el párrafo —o la estrofa— del documento cotejado del que sale la Cita, literal
 * y entero. Por encima de esto no se ofrece: un pasaje nunca se recorta ni se resume, así que
 * el que no cabe no está (`ofrecePasaje` de `tools/lib/pasaje.ts`, el único que lo decide; el
 * borde, igual al tope, sí se ofrece). Se cuenta como `MAX_CARACTERES_IMAGEN`, por puntos de
 * código y no por unidades UTF-16.
 *
 * **Nace en `undefined`, y con él no se ofrece ningún pasaje**: la puerta nace cerrada. Su
 * valor lo da Héctor, en un diff visible (la propuesta es 1.200); ningún agente se lo da, y
 * ninguna prueba fija su valor: pasan el tope por parámetro o lo parchean en una copia.
 */
export const MAX_CARACTERES_DEL_PASAJE: number | undefined = undefined;

/**
 * Longitud máxima del incipit de una Obra, en puntos de código — Historia 32.3, AD-30.
 *
 * El incipit es el comienzo de la Obra que declara una persona en su ficha (`incipit`, con
 * `npm run obra -- incipit`), y se corta solo en fin de frase o de verso: se toman unidades
 * enteras mientras quepan, y si ni la primera cabe no hay incipit (`ofreceIncipit` de
 * `tools/lib/pasaje.ts`, el único que lo decide; el borde, igual al tope, sí se ofrece).
 *
 * **Nace en `undefined`, y con él ninguna Página de Obra enseña «Cómo empieza»**. Su valor lo da
 * Héctor, en un diff visible (la propuesta es 400); ningún agente se lo da, y ninguna prueba fija
 * su valor: pasan el tope por parámetro o lo parchean en una copia.
 */
export const MAX_CARACTERES_DEL_INCIPIT: number | undefined = undefined;

/**
 * Tope del fragmento de la Tarjeta de Cita en los listados — UX-DR132, Historia 34.1.
 *
 * Puntos de código sin contar los saltos de verso, «…» incluido; solo lo rebasa una primera
 * palabra que ya no cabe (sale entera). Lo aplica solo
 * `recortarPorPalabra` de `src/lib/recorte.ts`, que corta en la última palabra entera: el
 * listado resume la Cita, nunca la publica recortada (NFR-12). Literal, sin cálculo: este módulo
 * viaja en el guion del filtro de los Directorios.
 */
export const MAX_CARACTERES_DE_TARJETA_DE_CITA = 120;

/**
 * Tope de la Cita en el título de pestaña y la meta descripción de la Página de Cita —
 * UX-DR131, Historia 34.1.
 *
 * Se cuenta igual que el de la Tarjeta y lo aplica la misma función; el verso pasa a una línea
 * (`enUnaLinea`) después de recortar, así que un título o una meta en verso lo rebasa en los
 * « / » que suma (tres caracteres por salto que quede dentro), a propósito. Quien llega desde un buscador decide si entrar leyendo
 * esto, así que lo que cabe va entero.
 */
export const MAX_CARACTERES_DE_TITULO_Y_META = 110;

/**
 * Entradas por página en los listados de Autor, de Tema, de Colección y de Obra — FR-5.
 *
 * La Página de Obra (Historia 22.4) pagina con este mismo número y la misma `Paginacion`: un
 * listado de la Obra no tiene por qué cortarse en otro sitio que el de su Autor.
 */
export const CITAS_POR_PAGINA = 50;

/**
 * Citas publicadas que necesita una Obra para que su página se **indexe** — FR-52.
 *
 * Existir no es indexarse: toda Obra con al menos una Cita publicada tiene página (es el
 * destino del título en la Atribución), pero una Obra de una sola Cita repite la Página de
 * esa Cita con otro título, y el buscador la leería como contenido duplicado. Con menos de
 * esto la página se sirve con `noindex, follow`, fuera del sitemap y del índice de Pagefind.
 *
 * Quien lo aplica es `esObraIndexable` (`src/lib/obras.ts`), y nadie más.
 */
export const MIN_CITAS_OBRA_INDEXABLE = 2;

/**
 * Citas publicadas que necesita un Personaje para que su página se **indexe** — Historia 35.3b
 * (FR-66, NFR-1 v9.1).
 *
 * **Inclusivo**: con al menos esto, se indexa. Todo Personaje con una Cita publicada tiene página
 * —es el destino de su nombre en la Atribución—, pero la de una sola frase repite la Página de
 * esa Cita con otro título. Con menos, la página se sirve con `noindex, follow`, fuera del sitemap,
 * del índice de Pagefind y sin vista de superficie. Cuenta las Citas que declaran el Personaje
 * (`citasDePersonaje`), no las de su Obra ni las de su universo.
 *
 * Quien lo aplica es `personajesIndexables` (`src/lib/publicado.ts`), y nadie más. El valor lo fija
 * la historia mientras Héctor no dé otro; ninguna prueba lo fija.
 */
export const MIN_CITAS_POR_PERSONAJE = 2;

/**
 * Proporción de las Citas de su Autor a partir de la cual una Obra **no** se indexa — FR-52.
 *
 * **Excluyente**: una Obra con el 90 % exacto de las Citas de su Autor ya no se indexa. Una
 * Obra que reúne casi todo su Autor repite su Página de Autor con otro título, y competir
 * contra uno mismo por la misma consulta es justo lo que la regla existe para impedir.
 *
 * Se recalcula en cada construcción con el Corpus de ese día, así que se corrige sola en los
 * dos sentidos: el día que el Autor gana Citas de otra obra, esta pasa a indexarse sin tocar
 * su ficha. Ante duplicados, se baja este tope; nunca se parchea una página (épica 22).
 */
export const MAX_PROPORCION_OBRA_DEL_AUTOR = 0.9;

/**
 * La congelación de la familia Obra — el freno de SM-11 (AD-25, Historia 22.8).
 *
 * Vive junto a los dos números de FR-52 porque es un dato más de la misma regla: mientras
 * esté declarada, una Obra se indexa **si cumple FR-52 y su ficha está en `indexables`** —la
 * lista de nombres de ficha que se indexaban el día que se congeló—. Ninguna entra; las que
 * dejan de cumplir la regla salen. La aplica `obrasIndexables` (`src/lib/publicado.ts`) en las
 * dos instancias del sitio, y la consultan por `congelacionVigente()` (`src/lib/obras.ts`) el
 * rastreo y, cuando existan, las ediciones en venta (22.9) y las Piezas que enlacen a Obras.
 *
 * **No se escribe a mano**: la compone `npm run obra -- congelar` desde la lista indexable
 * vigente y la devuelve a `undefined` `npm run obra -- levantar`. Ninguna de las dos hace
 * commit: congelar y levantar son commits de Héctor, revertibles con `git revert`, como
 * encender un Modelo en `ingreso.ts`. Nunca se deriva de la serie de indexación (AD-24).
 */
export interface CongelacionDeObras {
  /** La jornada en que se congeló, `AAAA-MM-DD`. */
  desde: string;
  /** Los nombres de ficha (`{slug-autor}--{slug-obra}`) que se indexaban al congelar. */
  indexables: readonly string[];
}

export const CONGELACION_DE_OBRAS: CongelacionDeObras | undefined = undefined;

/**
 * Si rige la medición de SM-11: mientras sea `true`, la lectura de la serie lee **enteras** las
 * familias Autor y Obra —la comparación de la misma jornada no admite muestra— y reparte el
 * resto del presupuesto entre las demás. Se apaga cuando SM-11 se juzgue.
 */
export const SM11_VIGENTE = true;

/** El primer despliegue de la Página de Obra (Historia 22.4): el origen del plazo de SM-11. */
export const PRIMER_DESPLIEGUE_DE_OBRAS = '2026-10-10';

/** Semanas tras el primer despliegue a partir de las cuales SM-11 se juzga. */
export const SEMANAS_HASTA_JUZGAR_SM11 = 8;

/*
 * Las jornadas en que un despliegue cambia lo que SM-11 compara (PRD §6.7): cada una es la del
 * despliegue que **llega al sitio en vivo** —no la de su commit— y se anota ese día; `undefined`
 * mientras no haya llegado. El informe de indexación las nombra en su línea SM-11, para que el
 * juicio sepa qué movió la comparación. Si la ventana se reinicia desde alguna lo decide Héctor.
 */

/** La reparación de la publicación, en rojo del 2026-10-11 al 2026-10-19 (Publicar, 09:22 UTC). */
export const DESPLIEGUE_DE_LA_REPARACION = '2026-10-19';

/**
 * La Tarjeta de Obra con los Directorios y la cabecera: las Épicas 24 y 26, juntas (26.11).
 *
 * **Llegó el 2026-10-29**: el merge `abb822c6ab` («merge: las Épicas 24 y 26, la Obra se ve y la
 * Cita sigue, con los Directorios y la cabecera») y su «Desplegar» de Publicar (ejecución
 * `40806576362`), que terminó a las 02:55:24 UTC de esa jornada. De ella se compone la segunda
 * entrada de `CORTES_DE_SM8`; la jornada de llegada se informa como «cambió» y el tramo nuevo de
 * SM-8 empieza la siguiente, la 2026-10-30. La escribió el bucle v8-ralph con la autorización de
 * Héctor del 2026-10-24.
 */
export const DESPLIEGUE_DE_OBRA_Y_DIRECTORIOS: string | undefined = '2026-10-29';

/** La portada de retorno, si llega antes del juicio de SM-11 (Historia 28.5). */
export const DESPLIEGUE_DE_LA_PORTADA_DE_RETORNO: string | undefined = undefined;

/**
 * La llegada en vivo del sitio de la Épica 23 — AD-9, AD-13, Historia 23.10.
 *
 * Es la jornada UTC en que el sitio con la lectura, las Marcas de llegada contadas una vez, las
 * salidas internas, la búsqueda asentada y la vista de Obra (Historias 23.5–23.9) **llega al sitio
 * en vivo** —el fin de «Desplegar», no el merge—, con la misma forma que las de arriba:
 * `undefined` mientras no haya llegado. **Le da valor Héctor, en un commit aparte (23.11), y ningún
 * agente la elige.**
 *
 * **Llegó el 2026-10-25**: el merge `63b2bb95d2` («merge: la Épica 23, medir la lectura») y su
 * «Desplegar» de Publicar, que terminó a las 17:48:18 UTC de esa jornada. La jornada de llegada es
 * mixta —páginas abiertas con el guion de la v7.1— y el tramo nuevo empieza la siguiente, la
 * 2026-10-26. La escribió el bucle v8-ralph con la autorización de Héctor del 2026-10-24.
 *
 * No está entre las jornadas que mueven SM-11 —no cambia lo que el buscador indexa, así que la
 * línea SM-11 del informe de indexación no la nombra—: solo parte series de la medición, por su
 * entrada en `CORTES_DE_SERIE_DECLARADOS` (abajo).
 */
export const DESPLIEGUE_DE_LA_LECTURA: string | undefined = '2026-10-25';

/**
 * La llegada en vivo de la búsqueda con filtros — la Épica 27, AD-9, Historia 27.9.
 *
 * Es la jornada UTC en que termina el trabajo «Desplegar» de Actions que lleva la 27 al sitio en
 * vivo —nunca la del merge—, con la misma forma que las de arriba: `undefined` mientras no haya
 * llegado. **Le da valor Héctor, en un commit aparte del día en que llega, y ningún agente la
 * elige.**
 *
 * La lee la orden de la línea base (23.10) para contar desde ella las ventanas de SM-6 y SM-13,
 * en su tabla de juicios por ventanas: la primera empieza la primera jornada UTC
 * completa tras la llegada, y la de llegada no entra en ninguna y se informa aparte, como
 * «cambió». No es un corte de serie —la combinación de filtros de `busqueda` ya era del
 * vocabulario de la 23, y `/buscar/` no emite vista—, así que no entra en
 * `CORTES_DE_SERIE_DECLARADOS` ni en `CORTES_DE_SM8`; tampoco cambia lo que SM-11 compara.
 */
/*
 * Llegó el 2026-10-30: el merge `c76c565210` desplegó con Publicar (ejecución 41066751732), cuyo
 * trabajo «Desplegar» terminó a las 14:19:28 UTC. Lo anota el bucle v8-ralph con la autorización
 * de Héctor del 2026-10-24.
 */
export const DESPLIEGUE_DE_LA_BUSQUEDA_CON_FILTROS: string | undefined = '2026-10-30';

/**
 * La llegada en vivo de «Citar y llevarse la Cita» — la Épica 30, AD-9, AD-13, Historia 30.1.
 *
 * Es la jornada UTC en que termina el trabajo «Desplegar» de Actions que lleva la Épica 30 al
 * sitio en vivo —nunca la del merge—, con la misma forma que las de arriba: `undefined` mientras
 * no haya llegado. **Le da valor Héctor, en un commit aparte (como la 23.11), y ningún agente la
 * elige.**
 *
 * Con ella llega el orden nuevo de la Página de Cita —las acciones antes de la Tarjeta de Obra, y
 * «Cómo citar» e «Inserta esta cita» detrás—, que cambia lo que miden la continuación de la Página
 * de Cita (SM-4, y su complemento SM-3) y SM-C5: su entrada en `CORTES_DE_SERIE_DECLARADOS` parte
 * solo la serie `continuacion-de-cita`, y el juicio de SM-C5 no compara ventanas a través de ella.
 */
export const DESPLIEGUE_DE_CITAR_Y_LLEVARSE: string | undefined = '2026-11-08';

/**
 * La llegada en vivo de «Lee el pasaje» — la Épica 31, AD-9, AD-13, Historia 31.2.
 *
 * Es la jornada UTC del **primer despliegue en que una Página de Cita enseña un pasaje en vivo**:
 * el que sigue a que Héctor dé valor a `MAX_CARACTERES_DEL_PASAJE`, porque con el tope en
 * `undefined` ninguna página lo pinta. **Nunca la del merge**: el merge publica la puerta cerrada.
 * `undefined` mientras no haya llegado; **le da valor Héctor, en un commit aparte, y ningún
 * agente la elige.**
 *
 * El pasaje entra en el bloque de desplegables de la Página de Cita, delante de «Cómo citar», y
 * cambia lo que miden la continuación de la Página de Cita y SM-C5: su entrada en
 * `CORTES_DE_SERIE_DECLARADOS` parte solo la serie `continuacion-de-cita`, como la de la 30.1.
 */
export const DESPLIEGUE_DEL_PASAJE: string | undefined = undefined;

/**
 * La llegada en vivo de la Cita atribuida — la Épica 35, AD-9, AD-13, Historia 35.7.
 *
 * Es la jornada UTC del **primer día en que hay una Cita atribuida publicada en vivo**: el
 * despliegue que sigue a que Héctor dé valor a los topes y al buzón de la puerta y apruebe la
 * primera. **Nunca la del merge**: con la puerta cerrada, el merge no cambia ninguna página. Si el
 * merge y la primera atribuida llegan en el mismo despliegue, es la misma jornada. `undefined`
 * mientras no haya llegado; **le da valor Héctor, en un commit aparte, y ningún agente la elige.**
 *
 * La primera atribuida cambia la Página de Cita —la atribuida no lleva «Cómo citar», pasaje ni
 * edición— y trae la Página de Personaje, que emite su vista de superficie: su entrada en
 * `CORTES_DE_SERIE_DECLARADOS` parte SM-8 y la continuación de la Página de Cita (con SM-C5), y
 * nada más —ni la lectura, cuya unidad nueva no tiene serie de antes, ni la búsqueda, sin evento
 * ni tramo nuevos—.
 */
export const DESPLIEGUE_DE_LA_ATRIBUIDA: string | undefined = '2026-11-15';

/**
 * La jornada UTC del primer día en que una Página de Obra enseña «Cómo empieza» en el sitio en
 * vivo — Historia 32.3, AD-9, AD-13.
 *
 * No es la del merge ni la del despliegue del código: el desplegable solo aparece cuando una ficha
 * declara su incipit y `MAX_CARACTERES_DEL_INCIPIT` tiene valor, así que la jornada es la del
 * primer despliegue en que las dos cosas se cumplen, tras dar valor al tope. `undefined` mientras
 * no haya llegado. **Le da valor Héctor, en un commit aparte del día en que llega, y ningún agente
 * la elige.** Parte la serie de la continuación de la Página de Obra (`continuacion-de-obra`, que
 * juzga SM-C4 en la orden de la línea base, Historia 32.4): la página 1 de una Obra con incipit
 * tiene otra primera pantalla.
 */
export const DESPLIEGUE_DEL_INCIPIT: string | undefined = undefined;

/**
 * La llegada en vivo de «La Obra como destino» — Historia 32.4, AD-9, AD-13, PRD §7 (SM-C4).
 *
 * Es la jornada UTC del primer día en que la página 1 de Obra cambia en el sitio en vivo —«Dónde
 * leer esta obra» plegado antes del listado y sin el salto de la 24.7—: la del trabajo «Desplegar»
 * de Actions que la lleva, nunca la del merge, con la misma forma que las de arriba: `undefined`
 * mientras no haya llegado. **Le da valor Héctor, en un commit aparte del día en que llega, y
 * ningún agente la elige.**
 *
 * La lee la orden de la línea base (23.10) para contar desde ella las ventanas de SM-C4 —la
 * continuación desde el listado de la Página de Obra—, en su tabla de juicios por ventanas: la
 * primera empieza la primera jornada UTC completa tras la llegada, y la de llegada no entra en
 * ninguna y se informa aparte, como «cambió». Es la llegada de un juicio, como
 * `DESPLIEGUE_DE_LA_BUSQUEDA_CON_FILTROS`, y no un corte de serie: no entra en
 * `CORTES_DE_SERIE_DECLARADOS`.
 */
export const DESPLIEGUE_DE_LA_OBRA_COMO_DESTINO: string | undefined = '2026-11-15';

/**
 * La llegada en vivo de los paneles de la Página de Cita y de la de Autor — la Épica 36, AD-9,
 * AD-13, Historia 36.1.
 *
 * Es la jornada UTC en que termina el trabajo «Desplegar» de Actions que lleva la Épica 36 al
 * sitio en vivo —nunca la del merge—, con la misma forma que las de arriba: `undefined` mientras
 * no haya llegado. **Le da valor Héctor, en un commit aparte, y ningún agente la elige.**
 *
 * Con ella cambia el aspecto de lo que sigue a la Cita —la Tarjeta de Obra, las herramientas y las
 * Rutas de salida, en paneles y con Fichas de Cita—, que es lo que miden la continuación de la
 * Página de Cita (SM-4, y su complemento SM-3) y SM-C5; y, porque la Tarjeta de Cita es una sola
 * (AD-19), también el listado de la Página de Obra, que pasa a Fichas y es lo que mide SM-C4. Su
 * entrada en `CORTES_DE_SERIE_DECLARADOS` parte las dos continuaciones, `continuacion-de-cita` y
 * `continuacion-de-obra`, y nada más.
 */
export const DESPLIEGUE_DE_LOS_PANELES: string | undefined = '2026-11-15';

/*
 * Los cortes de serie de la medición — AD-9, AD-13, Historia 23.10.
 *
 * Un corte es una jornada a partir de la cual una serie no se compara con lo de antes porque
 * cambió el instrumento que la mide: la llegada en vivo que cambia qué se emite o cómo, su
 * reversión, un cambio de los cortes de tramo de `busqueda` (vocabulario) o un cambio de
 * `MIN_MS_VISIBLES_PARA_LA_LECTURA`, que repite la línea base. Cada entrada dice su jornada, qué
 * cambió y qué series parte, y **la jornada sale siempre de una constante de despliegue**, nunca
 * de un literal: la lista se compone de ellas y filtra las que aún no llegaron. Una entrada nueva
 * entra con su historia, y con su constante.
 *
 * La lectura de la línea base parte cada serie solo por las entradas que la nombran, sin elegir
 * ninguna ni suponer cuántas hay: el tramo nuevo empieza la primera jornada UTC completa tras la
 * llegada, y la de llegada se informa aparte, como «cambió». Dos entradas en la misma jornada, con
 * distinto motivo, son un solo «cambió».
 */

/**
 * Las series de la medición que un corte puede partir. `continuacion-de-cita` (Historia 30.1) es
 * la continuación de la Página de Cita (SM-4 y SM-3) y SM-C5, y nada más: partir `lectura`
 * partiría las tasas de lectura de todas las superficies. Se lee en la intersección de su tramo y
 * del de `lectura`. `continuacion-de-obra` (Historia 32.3) es la continuación de la Página de Obra.
 */
export type SerieDeMedicion = 'sm8' | 'lectura' | 'busqueda' | 'continuacion-de-cita' | 'continuacion-de-obra';

/** Un corte de serie tal como se declara: su jornada es la de una constante de despliegue. */
export interface CorteDeSerie {
  /** La jornada UTC de la llegada en vivo, `AAAA-MM-DD`; `undefined` mientras no haya llegado. */
  readonly jornada: string | undefined;
  /**
   * El nombre de la constante de la que sale `jornada` (Historia 31.2): con él se nombra la línea
   * base que abre y un juicio declara las llegadas que lo parten.
   */
  readonly deDondeLlega: string;
  /** Qué cambió, como lo nombra el informe. */
  readonly que: string;
  /** Las series que parte. */
  readonly series: readonly SerieDeMedicion[];
}

/** Un corte que ya llegó: el que tiene jornada. */
export interface CorteLlegado extends CorteDeSerie {
  readonly jornada: string;
}

/**
 * La lista declarada, en el orden en que se escribió: cada jornada es una constante de arriba.
 * La de la Épica 23 parte SM-8 —la marca se cuenta una vez por llegada y la vista sale del fichero
 * diferido—, la serie de la lectura y la de la búsqueda, que empiezan con ella; la de la 24 con la
 * 26 parte SM-8, porque los Directorios emiten vista; la de la 30 parte solo la continuación de la
 * Página de Cita y SM-C5 (Historia 30.1), y la del pasaje de la 31, lo mismo (Historia 31.2); la
 * de la primera atribuida (35.7), SM-8 y la continuación de la Página de Cita; la del incipit de
 * la 32 parte solo la continuación de la Página de Obra (Historia 32.3), y la de los paneles de
 * la 36, las continuaciones de la Página de Cita y de la de Obra (Historia 36.1).
 * Cada entrada nombra su constante en `deDondeLlega`, y una prueba lo coteja con su `jornada:`.
 */
export const CORTES_DE_SERIE_DECLARADOS: readonly CorteDeSerie[] = [
  {
    jornada: DESPLIEGUE_DE_LA_LECTURA,
    deDondeLlega: 'DESPLIEGUE_DE_LA_LECTURA',
    que: 'la llegada de la Épica 23 (la lectura, las marcas contadas una vez, las salidas y la búsqueda asentada)',
    series: ['sm8', 'lectura', 'busqueda'],
  },
  {
    jornada: DESPLIEGUE_DE_OBRA_Y_DIRECTORIOS,
    deDondeLlega: 'DESPLIEGUE_DE_OBRA_Y_DIRECTORIOS',
    que: 'la llegada de la Tarjeta de Obra con los Directorios (Épicas 24 y 26)',
    series: ['sm8'],
  },
  {
    jornada: DESPLIEGUE_DE_CITAR_Y_LLEVARSE,
    deDondeLlega: 'DESPLIEGUE_DE_CITAR_Y_LLEVARSE',
    que: 'el orden nuevo de la Página de Cita: las acciones antes de la Tarjeta de Obra, con “Cómo citar” e “Inserta esta cita” detrás',
    series: ['continuacion-de-cita'],
  },
  {
    jornada: DESPLIEGUE_DEL_PASAJE,
    deDondeLlega: 'DESPLIEGUE_DEL_PASAJE',
    que: '“Lee el pasaje” en la Página de Cita',
    series: ['continuacion-de-cita'],
  },
  {
    jornada: DESPLIEGUE_DE_LA_ATRIBUIDA,
    deDondeLlega: 'DESPLIEGUE_DE_LA_ATRIBUIDA',
    que: 'la primera Cita atribuida publicada',
    series: ['sm8', 'continuacion-de-cita'],
  },
  {
    jornada: DESPLIEGUE_DEL_INCIPIT,
    deDondeLlega: 'DESPLIEGUE_DEL_INCIPIT',
    que: '«Cómo empieza» en la página 1 de Obra',
    series: ['continuacion-de-obra'],
  },
  {
    jornada: DESPLIEGUE_DE_LOS_PANELES,
    deDondeLlega: 'DESPLIEGUE_DE_LOS_PANELES',
    que: 'los paneles de la Épica 36: la Tarjeta de Obra, las herramientas y las Rutas de salida de la Página de Cita en Panel de bloque, y las Fichas de Cita en ella y en los listados',
    series: ['continuacion-de-cita', 'continuacion-de-obra'],
  },
];

/**
 * Los cortes que ya llegaron, ordenados por jornada: filtra los que no tienen y conserva el orden
 * declarado entre los de la misma jornada (`sort` es estable).
 */
export function cortesQueLlegaron(declarados: readonly CorteDeSerie[]): CorteLlegado[] {
  return declarados
    .filter((corte): corte is CorteLlegado => corte.jornada !== undefined)
    .sort((a, b) => (a.jornada < b.jornada ? -1 : a.jornada > b.jornada ? 1 : 0));
}

/**
 * La lista de cortes de serie, solo con los que llegaron y en orden.
 *
 * La llamada va marcada `@__PURE__` (y la de `CORTES_DE_SM8`, abajo) desde la Historia 26.6: el
 * guion del filtro de los Directorios importa `PAUSA_DE_TECLEO_MS` de este módulo, y el
 * empaquetado no sabe por sí solo que una llamada de nivel superior no tiene efectos, así que
 * metía en el fichero del navegador la lista de cortes entera, que nadie lee allí.
 */
export const CORTES_DE_SERIE: readonly CorteLlegado[] = /* @__PURE__ */ cortesQueLlegaron(CORTES_DE_SERIE_DECLARADOS);

/**
 * Su proyección sobre SM-8 — las entradas que parten la serie del canal propio, en el mismo orden
 * (Héctor, 2026-10-19). Mientras ninguna constante tenga valor está vacía, y el informe lo dice.
 * Desde la 23.11 su primera entrada es la llegada de la Épica 23, compuesta de
 * `DESPLIEGUE_DE_LA_LECTURA`; la segunda llega con `DESPLIEGUE_DE_OBRA_Y_DIRECTORIOS` (26.11).
 */
export const CORTES_DE_SM8: readonly CorteLlegado[] = /* @__PURE__ */ CORTES_DE_SERIE.filter((corte) =>
  corte.series.includes('sm8'),
);

/**
 * Las pasadas de prueba que escriben a propósito en el D1 de producción — AD-9, AD-14,
 * Historia 23.10 (Héctor, 2026-10-23).
 *
 * Son dos y ninguna más: la de la Historia 25.3, sobre el sitio en vivo, y la de la 25.7, cuyo
 * clic en la tarjeta de Facebook aterriza en la canónica en vivo. Cada una deja registros de
 * verdad en la tabla que no son visitas, así que la lectura de la línea base los descuenta —los de
 * esas rutas en esa jornada, y ninguno más— en cada lectura. **La anota Héctor el día de la
 * pasada**, con su jornada UTC y las rutas que recorrió; ningún agente la anota. `DESPLIEGUE.md` §3
 * la cita y no la copia, y la lectura la lee y no la copia.
 *
 * La baliza de prueba con que se comprueba el receptor no es una pasada: va a una ruta que ninguna
 * página publica, se borra en la misma orden y se descuenta por su ruta.
 */
export interface PasadaEnProduccion {
  /** Qué pasada fue, como la nombra su historia: «25.3», «25.7». */
  readonly pasada: string;
  /** La jornada UTC en que escribió, `AAAA-MM-DD`. */
  readonly jornada: string;
  /** Las rutas que recorrió, como las guarda el receptor (`/cita/<slug>/`). */
  readonly rutas: readonly string[];
}

export const PASADAS_QUE_ESCRIBEN_EN_PRODUCCION: readonly PasadaEnProduccion[] = [
  { pasada: '25.3', jornada: '2026-10-29', rutas: ['/cita/jose-marti-cultivo-una-rosa-blanca-en-junio-como/'] },
];

/**
 * Lecturas de su superficie que cierran una línea base — AD-9, FR-56, Historia 23.10.
 *
 * La línea base de cada métrica empieza la primera jornada UTC completa del tramo vigente de su
 * serie y se cierra la jornada en que reúne este mínimo de lecturas de su superficie —de búsquedas
 * asentadas, la de SM-6 y SM-13—; no es un número de días. Las ventanas con que se juzgan después
 * las tasas reúnen cada una el mismo mínimo.
 *
 * **300, valor de Héctor** (2026-10-24), dado en un diff visible en la 23.11 antes de leer la
 * primera línea base: ninguna fuente se lo da, y ningún agente lo elige ni lo cambia. Sigue
 * admitiendo `undefined`, como `CONGELACION_DE_OBRAS`, que significa «sin mínimo declarado»: el
 * informe lo dice y nunca da una línea base por cerrada. Que una línea base cerrada sea **buena**
 * no lo dice ningún número: lo anota Héctor en `DESPLIEGUE.md` §3.
 */
export const MIN_LECTURAS_DE_LINEA_BASE: number | undefined = 300;

/**
 * Si Facebook entra en la comparación de SM-12 entre destinos — AD-9, SM-12, Historia 23.10.
 *
 * Apagado: no consta todavía que `?via=` sobreviva al clic en la tarjeta que Facebook compone del
 * enlace, y sin eso las lecturas con `via=facebook` serían una cota de cuánto se pierde, no una
 * difusión comparable con la de los demás destinos. La lectura informa Facebook aparte, con el
 * motivo. **Lo enciende Héctor en la 25.7**, en un diff visible, si la matriz dice que la marca
 * sobrevive; ningún agente lo enciende.
 */
export const SM12_CON_FACEBOOK = false;

/**
 * Rutas de Página de Cita con una sola vista en una jornada a partir de las cuales esa jornada es
 * una **ráfaga** — AD-9, FR-56, Historia 23.10.
 *
 * Es la firma mecánica de un rastreador que recorre el sitio cargando cada Cita una vez: cien
 * rutas o más con exactamente una vista de carga el mismo día. La lectura de la línea base da la
 * razón lecturas/vistas de esos pares frente a la del resto; si se parecen, el tiempo mínimo de la
 * lectura no está separando máquinas de personas, y lo ajusta Héctor (23.5). El valor, cien, lo da
 * el plan (FR-56); moverlo lo decide Héctor, en un diff visible.
 */
export const MIN_RUTAS_DE_CITA_EN_RAFAGA = 100;

/**
 * Citas del mismo Autor que ofrece una Página de Cita en «Más de {Autor}» — UX-DR17, UX-DR69.
 *
 * Del Autor, **sin las de su Obra**, que ya tiene su propio bloque (`MAX_CITAS_DE_LA_MISMA_OBRA`),
 * ni la propia ni la que ofrece «Siguiente» (Historia 24.6). Las elige `citasRelacionadas`.
 *
 * Un entero de 2 o más: lo reparte `repartir`, que con menos lanza y para la construcción.
 */
export const MAX_CITAS_RELACIONADAS = 4;

/**
 * Citas de la misma Obra que ofrece una Página de Cita en «De la misma obra» — UX-DR68, AD-9,
 * Historia 24.6.
 *
 * En el orden del libro, sin la propia ni la que ofrece «Siguiente». Una Página de Cita lleva
 * al pie como mucho esta cifra más `MAX_CITAS_RELACIONADAS` Tarjetas (hoy, 3 + 4). Las elige
 * `citasDeLaMismaObra`; moverlo lo decide Héctor, en un diff visible. Un entero de 2 o más: lo
 * reparte `repartir`, que con menos lanza y para la construcción.
 */
export const MAX_CITAS_DE_LA_MISMA_OBRA = 3;

/**
 * Obras que la Lista de Obras de la Página de Autor enseña antes de las Citas — UX-DR130, FR-4,
 * AD-9, Historia 34.2. Valor de Héctor del 2026-11-05.
 *
 * Con más, la Lista pinta las primeras y pliega el resto en un Desplegable cerrado («Y {m} obras
 * más», `rotuloDeObrasPlegadas`), para que la primera Cita no quede pantallas abajo (Rafael
 * Barrett, con su Lista entera, la dejaba a unos 3.249 px a 360 × 640). `/obras/` no se pliega nunca.
 * Moverlo lo decide Héctor, en un diff visible. Literal: el filtro de los Directorios importa este
 * módulo y un cálculo aquí engordaría su guion.
 */
export const MAX_OBRAS_ANTES_DE_LAS_CITAS = 3;

/**
 * Saltos de enlace interno desde la portada en los que toda superficie publicada debe
 * alcanzarse — NFR-5, AD-11 extendido.
 *
 * Publicable y alcanzable son el mismo conjunto: una página anunciada a la que no llega
 * ningún enlace es una página que solo existe para el buscador. Tres saltos es lo que hoy
 * cuesta lo más hondo del sitio —portada, Autor o Tema, Cita—, y dejarlo acotado impide
 * que una superficie nueva se cuelgue de una cadena cada vez más larga.
 */
export const MAX_SALTOS_DESDE_LA_PORTADA = 3;

/**
 * Suelo de Autores de tradición latinoamericana, en porcentaje — §6.1 del PRD.
 *
 * El suelo es explícito porque el sesgo hacia España es el resultado por defecto de
 * cualquier curación no vigilada: se llega a él sin decidirlo, empezando por los autores
 * que uno tiene más a mano.
 *
 * **QUÉ MIDE, que cambió el 2026-09-05 y el valor no.** Se mide sobre los Autores de
 * **tradición hispánica** —`latinoamericana` + `peninsular`—, no sobre el Corpus entero.
 * Antes el denominador eran todos los Autores, y con ese denominador cada clásico universal
 * que entraba diluía un compromiso que no tenía nada que ver con él: cuarenta Autores de
 * tradición `otra` habrían tirado el indicador del 51,4 % al 24 % **sin que un solo Autor
 * hispánico cambiara de sitio**. El compromiso del brief es «no escorar hacia España», y eso
 * es una afirmación sobre el reparto entre peninsulares y latinoamericanos, nunca sobre
 * cuántos griegos hay.
 *
 * **El 40 no se ha tocado.** Bajarlo habría soltado el diferenciador que el brief llama la
 * ventaja competitiva; cambiar el denominador lo deja intacto y además lo hace más fiel a lo
 * que se prometió. Medido sobre hispánicos, el 2026-09-05 va al 56,2 %.
 */
export const SUELO_TRADICION_LATINOAMERICANA = 40;

/**
 * Autores de tradición `otra` a los que aspira el Corpus — FR-49, v6.
 *
 * **Sin poner, y a propósito.** Desde la v6 los clásicos universales —la antigüedad, la
 * tradición teológica— se cuentan **aparte** del suelo panhispánico, con meta propia; pero
 * cuál es esa meta es un listón, y el listón lo pone Héctor. `undefined` significa
 * exactamente eso: el informe dice cuántos hay y dice que falta el número, en vez de
 * inventárselo. El día que se ponga, es un diff de una línea y visible.
 *
 * `otra` **no** es sinónimo de traducido ni de extranjero: Rizal y Pardo de Tavera son `otra`
 * y escribieron en español. Es la tercera categoría del esquema desde la v1, no un cajón.
 */
export const META_AUTORES_DE_OTRA_TRADICION: number | undefined = undefined;

/**
 * Tope de bytes de guion en línea que puede llevar una Página de Cita — AD-6, NFR-2.
 *
 * Existía como literal dentro de la prueba de la Historia 2.1, que además solo medía
 * construcciones **sin** medición configurada: el guion que instala `medicion.ts` no
 * entraba en la cuenta y creció dos veces sin que nadie lo viera. Con nombre y en un solo
 * sitio, las dos pruebas —la de la página y la de la página con medición— parten del
 * mismo número, y subirlo es una decisión visible en el diff.
 *
 * No cuenta el `application/ld+json` de los datos estructurados: no es JavaScript
 * ejecutable y el navegador no lo interpreta.
 *
 * Subido de 6144 a 6656 en la v2, por el motivo que la propia prueba de la Historia 2.1
 * dejó previsto —«se sube cuando una isla nueva entra a propósito, no cuando algo engorda
 * por su cuenta»—: la Historia 10.3 añadió una tercera isla, la de compartir enlace.
 * Antes de subirlo se compactó el guion de medición, que pasó de 952 a 572 bytes; el tope
 * nuevo deja unos 400 de margen, suficiente para no ir justo y poco para que un
 * crecimiento futuro pase inadvertido.
 *
 * Medido en la Historia 23.8, sin moverlo: `/buscar/` lleva **6.441 bytes** en línea con la
 * medición puesta (215 libres; 3.535 antes), porque su isla carga ahora la búsqueda asentada —el
 * estado que se ve, sus tres disparadores (con el `auxclick` del botón central), la página que nunca
 * se vio, la memoria de la carga, la marca del historial y el reintento de verdad tras un índice que
 * falla (`?{n}` y `destroy()`)— y lleva dentro, por su texto, la parte pura que decide qué emitir
 * (`asentamientoDeBusqueda`) con sus constantes del vocabulario. Es la superficie más justa del
 * sitio: la Página de Cita con Imagen sigue en 5.630 (1.026 libres). Lo que la Épica 27 le añada
 * (los filtros, «Mostrar 30 más», el aviso del índice) no cabe en ese hueco: sube el tope en el
 * mismo diff, con la medida, o compacta antes el texto de la parte pura al construir.
 *
 * Medido otra vez en la Historia 26.2, sin moverlo: `/buscar/` lleva **6.554 bytes** con la
 * medición puesta (102 libres), porque su isla lee el tipo del filtro de Pagefind, aplica las
 * opciones de `OPCIONES_DE_PAGEFIND` antes de cada búsqueda y pinta Directorio y Portada con el
 * bloque de Obra, que pasó a ser compartido (`TIPOS_CON_TITULO_EN_SANS`). La Página de Cita con
 * Imagen sigue en 5.630.
 *
 * Medido otra vez en la Historia 27.1, sin moverlo: `/buscar/` lleva **6.622 bytes** con la
 * medición puesta (34 libres), porque pinta la línea del Autor también bajo el resultado de Cita
 * (`TIPOS_CON_LINEA_DE_AUTOR`), con el mismo código que la de Obra. Es lo último que cabe en
 * línea: la 27.2 saca el guion de `/buscar/` a un fichero empaquetado con su propio tope (AD-6).
 *
 * Historia 27.2, sin moverlo: `/buscar/` ya no lleva guion propio en línea —solo el arranque de la
 * medición, como toda página—, porque su isla es ahora el `<script>` empaquetado de
 * `src/components/Busqueda.astro`, que se descarga aparte y se mide con su propio tope,
 * `MAX_BYTES_GUION_DE_LA_BUSQUEDA`. La superficie más justa vuelve a ser la Página de Cita con
 * Imagen.
 *
 * Subido de 6656 a 7680 en la Historia 30.3, con la medida: la isla de Copiar atiende también
 * «Cómo citar» —escribe la fecha de consulta del visitante con `fechaDeConsulta`, que viaja por
 * su texto, enseña los tres botones y copia cada Referencia—, y su guion pasa de 1.138 a 2.738
 * bytes. La Página de Cita con Imagen y la medición puesta pasa de **5.651 a 7.251 bytes**
 * (+1.600; medido en `tests/unit/medicion.test.ts`, «la Página de Cita no pierde su listón»).
 * Antes de subirlo se compactó lo nuevo —nombres cortos, sin sangría ni plantillas anidadas— desde
 * 7.590, y el tope nuevo dejaba 429 de margen, el criterio de la v2. La revisión 1 de la 30.3 le
 * sumó 83 bytes (la fecha en cada pulsación, la etiqueta por `querySelector` y el dueño de la
 * región): la página queda en unos **7.334 bytes**, con unos **346** de margen. La 30.4, que añade
 * «Copiar el fragmento» a la misma isla, lo vuelve a medir.
 */
export const MAX_BYTES_DE_GUION = 7680;

/*
 * Los topes de la lista cerrada de guiones externos — AD-6, AD-9, Historia 23.1.
 *
 * `MAX_BYTES_DE_GUION` mide lo que va en línea; estos miden lo que se **descarga**, una
 * entrada por cosa que `src/lib/guiones.ts` deja pedir. Cuentan los bytes UTF-8 sin comprimir
 * del fichero, de lo que importa de forma estática y de lo que arranca al ejecutarse (el worker
 * de Pagefind), y los vigila
 * `tests/unit/medicion.test.ts` sobre el `dist/` de un sitio construido con punto final y con
 * Pagefind. Cada uno se fijó con el precedente de `MAX_BYTES_DE_GUION`: lo medido el
 * 2026-10-24 más unos 400 bytes, suficiente para no ir justo y poco para que un crecimiento
 * pase inadvertido. Subir uno es una decisión visible en el diff, como subir aquel.
 */

/**
 * El fichero de medición, `/medicion/{versión}.js` — lo compone `guionDeMedicion`.
 *
 * Medido: 920 bytes con el punto final de producción (el más largo de los que se usan; 886 con
 * el de las pruebas). No importa nada. Lleva el punto final dentro, así que una dirección más
 * larga lo engorda byte a byte.
 *
 * Medido de nuevo en la Historia 23.2: **1.128 bytes** con el punto final de producción (1.096
 * con el de las pruebas). Creció porque ya no manda las cinco claves a todo evento: lleva una
 * tabla por evento, compuesta desde `CAMPOS_DE_EVENTO` de `src/lib/vocabulario.ts`, con el
 * conjunto de cada campo, y los destinos pasaron de cinco a ocho. Cabe en el tope de la 23.1,
 * que no se sube; las Historias 23.5 a 23.9 lo vuelven a medir al añadir sus eventos.
 *
 * Subido de 1.320 a 2.420 en la Historia 23.5: medido, **2.024 bytes** con el punto final de
 * producción (1.979 con el de las pruebas), más unos 400 de margen, como la 23.1; tras su
 * revisión —la lectura que debía la carga sale aunque el temporizador llegue tarde, y de
 * `data-vistas` solo salen vistas—, **2.096** (2.051), y el tope no se mueve. Creció porque
 * el fichero dejó de ser solo un emisor: lleva el reloj de la Lectura —visibilidad acumulada con
 * `visibilitychange`, el temporizador con lo que falta y las cuatro escuchas de interacción—, la
 * memoria de `primera` por métrica, con la correspondencia de cada acción con la suya, y la carga
 * nueva de `pageshow` con `persisted`. Nada de eso cabe en el arranque en línea, que no cambia, ni
 * cuenta en `MAX_BYTES_DE_GUION`: es justo el hueco para el que la 23.1 sacó la medición a un
 * fichero. Las Historias 23.6 a 23.9 lo vuelven a medir al añadir lo suyo.
 *
 * Subido de 2.420 a 2.880 en la Historia 23.6: medido, **2.482 bytes** con el punto final de
 * producción (2.483 con la barra final; 2.450 con el de las pruebas), más unos 400 de margen,
 * como la 23.1 y la 23.5. Sin subirlo no cabía: creció 386 bytes porque el fichero lee también la
 * Marca de difusión (`?via=`) —una fuente más y su conjunto en la tabla de las tres vistas y la
 * lectura— y quita las dos marcas de la dirección con `history.replaceState`, con la función pura
 * que parte la búsqueda (`SIN_MARCAS_DE_LLEGADA`) viajando dentro como texto. Sigue sin contar en
 * `MAX_BYTES_DE_GUION`, que no se mueve. Tras sus dos revisiones —las marcas viajan solo con
 * las vistas que declara la página y con la lectura, la dirección nueva va entera, con
 * `location.origin`, y quitar las marcas no deja un `?&` sin nada—, **2.548** (2.549 con la barra
 * final; 2.516 con el de las pruebas), y el tope no se mueve. Las Historias 23.7 a 23.9 lo
 * vuelven a medir.
 *
 * Subido de 2.880 a 3.730 en la Historia 23.7: medido, **3.330 bytes** con el punto final de
 * producción (3.331 con la barra final; 3.298 con el de las pruebas), más unos 400 de margen, como
 * la 23.1, la 23.5 y la 23.6. Sin subirlo no cabía: creció 782 bytes sobre los 2.548 de la 23.6
 * porque el fichero emite la Salida interna —el evento en su tabla, con el conjunto de las
 * dieciséis zonas del vocabulario (unos 250 bytes él solo), y la escucha de `click` que descarta
 * lo que no es salida, toma la zona del contenedor más cercano, se gasta una vez por carga y emite
 * antes la lectura—. Tras la revisión de la 23.7, que compara `target` con `_self` sin distinguir
 * mayúsculas, mide **3.339** (3.340; 3.307): 791 bytes sobre la 23.6 y 391 de margen, y el tope no
 * se mueve. Sigue sin contar en `MAX_BYTES_DE_GUION`, que no se mueve. Las Historias 23.8 y 23.9
 * lo vuelven a medir.
 *
 * Medido de nuevo en la Historia 23.8: **3.487 bytes** con el punto final de producción (3.488 con
 * la barra final; 3.455 con el de las pruebas), 148 sobre los 3.339 de la 23.7 y 243 de margen, así
 * que el tope no se mueve. Creció porque el fichero emite la `busqueda`: su entrada en la tabla, con
 * el tramo y los filtros que le pasa la isla de `/buscar/` y los dos conjuntos del vocabulario con
 * que los coteja (los cuatro rótulos de `TRAMOS` y las seis combinaciones de `FILTROS`). Lo demás
 * de la búsqueda asentada —qué estado cuenta, cuándo y una vez— vive en la isla, en línea, y cuenta
 * en `MAX_BYTES_DE_GUION` de `/buscar/`, que tampoco se mueve. La Historia 23.9 lo vuelve a medir.
 *
 * Medido de nuevo en la Historia 23.9: **3.647 bytes** con el punto final de producción (3.648 con
 * la barra final; 3.602 con `https://ejemplo.invalid/e`, el de las pruebas unitarias, y 3.600 con
 * `http://localhost:8787/e`, el del receptor local), 160 sobre los 3.487 de la 23.8 y 83 de margen
 * con el de producción, así que el tope no se mueve. Creció porque el fichero emite la vista de
 * Obra: su entrada en la tabla,
 * con la marca `indexable` y el conjunto de las dos marcas de Obra del vocabulario con que la
 * coteja, el evento en la lista de vistas que salen de `data-vistas`, y la lectura de la marca del
 * atributo del `<html>` una vez al activarse, que solo viaja con la vista que declara la página. Con
 * ella el fichero emite ya todo el vocabulario.
 *
 * Medido de nuevo en la fase B de la Historia 30.5: **3.700 bytes** con el punto final de producción
 * (3.701 con la barra final; 3.652 con `http://localhost:8787/`), 53 sobre los 3.647 de la 23.9 y
 * 30 de margen, así que el tope no se mueve. Creció por las dos entradas sin campos de las acciones
 * de citar, `copiado-de-referencia` y `copiado-de-fragmento`, en la tabla.
 */
export const MAX_BYTES_GUION_DE_MEDICION = 3730;

/**
 * El generador de la Imagen de Cita, `public/islas/imagen.js` — AD-6, AD-7.
 *
 * Medido: 7.153 bytes, sin importaciones. Lo pide la Página de Cita al pulsar y `/kit` y
 * `/lote` al cargar.
 */
export const MAX_BYTES_GUION_DE_IMAGEN = 7550;

/**
 * El cliente de Pagefind, `/pagefind/pagefind.js`, y el worker que arranca — FR-7.
 *
 * Medido: 86.810 bytes con Pagefind 1.5.2 — el cliente, 45.555, y el worker que crea al
 * iniciarse con `new Worker`, `/pagefind/pagefind-worker.js`, 41.255 (lo declara la entrada en
 * `arranca`); ninguno importa nada de forma estática. El índice y el WebAssembly llegan por
 * `fetch` y no cuentan, y lo segundo es una elección, no un descuido: el WebAssembly **es** código
 * que se ejecuta, pero no es guion —no lo ve `<script>`, `import()` ni `new Worker`, que es lo que
 * la lista cierra—, llega solo tras enfocar o buscar, como el resto de Pagefind, y su peso lo fija
 * Pagefind por idioma, no el proyecto. Si un día hubiera que contarlo, sería otra entrada con su
 * tope, no este número. Hasta la revisión de la 23.1 solo contaba el
 * cliente, y el worker se descargaba al enfocar el campo fuera de toda cuenta. No lo escribe el
 * proyecto: lo escribe Pagefind al construir, así que subir de versión puede moverlo, y este
 * tope es lo que hace que eso se vea.
 */
export const MAX_BYTES_GUION_DE_PAGEFIND = 87200;

/**
 * El filtro de los Directorios, el `<script>` de `src/components/FiltroDelDirectorio.astro` que
 * Astro emite como fichero en `/_astro/` — AD-6, Historia 26.6.
 *
 * Es el primer guion **empaquetado** de la v8: un `<script>` procesado, que solo piden `/autores/`
 * y `/obras/` con `<script type="module" src>`, y que nunca va en línea (`assetsInlineLimit` en
 * `astro.config.mjs`). Lleva dentro, por importación, `normalizar` (AD-3), los recuentos de
 * `src/lib/recuentos.ts`, la decisión de `src/lib/filtroDelDirectorio.ts`, el segundo ritmo de
 * `src/lib/anuncio.ts` y `PAUSA_DE_TECLEO_MS`; el tope cuenta el fichero con lo que importe de
 * forma estática, y lo vigila `tests/unit/medicion.test.ts` sobre `dist/`.
 *
 * Medido el 2026-10-28: **2.969 bytes**, un solo fichero sin importaciones —el empaquetado mete
 * dentro lo que importa—, el mismo en `/autores/` y `/obras/` y con o sin punto final de medición,
 * porque no lleva contenido. Más unos 400 de margen, como los demás topes de la lista. La medida
 * cuenta con las dos llamadas de nivel superior de este módulo marcadas `@__PURE__`
 * (`CORTES_DE_SERIE`, `CORTES_DE_SM8`): sin la marca, el fichero arrastraba la lista de cortes
 * entera y medía 3.510. Tras las dos revisiones de la historia —la sombra que guarda el alto del
 * recuento, la lectura del modelo por los selectores de cada fila y la espera a la letra compuesta
 * (`compositionend`)— mide **3.167 bytes** (2026-10-28), y el tope se rederiva con la misma regla:
 * 3.167 más unos 400.
 *
 * Historia 27.2 — rederivado con la misma regla. La búsqueda importa también los ritmos de
 * `src/lib/anuncio.ts` y los recuentos, y el empaquetado saca lo que los dos guiones comparten a un
 * trozo que importan los dos: el filtro deja de ser un solo fichero y arrastra, con el trozo,
 * `anunciar`, el `ahora` del segundo ritmo y `temaEnFrase`, que no usa. Mide **3.460 bytes**
 * (2026-10-29): 2.963 de su fichero y 497 del trozo. Tope: 3.460 más unos 400. Tras las dos
 * revisiones de la 27.2 el trozo mide 501 y el filtro **3.464** (2026-10-29): sigue a ~400 del tope,
 * que no se mueve.
 *
 * Historia 27.3 — el trozo compartido cambia: `recuentoDeCitas` se muda a `src/lib/recuentos.ts`
 * para el rótulo de cada Obra del selector de `/buscar/`, y el trozo pasa a medir 552. El filtro
 * mide **3.515 bytes** (2026-10-29): 2.963 de su fichero y 552 del trozo. Tope, con la misma
 * regla: 3.515 más unos 400.
 *
 * Historia 35.5 — el filtro alcanza la sección «Personajes»: lee qué grupos son de la sección,
 * oculta la sección entera, aparta las letras de los dos bloques y el salto, y cuenta aparte a los
 * Personajes (`fraseDelFiltro` con sus letras y `recuentoDePersonajes`, que pasa al trozo). Mide
 * **4.329 bytes** (2026-11-13): 3.706 de su fichero y 623 del trozo, medidos por
 * `tests/unit/medicion.test.ts` sobre el Corpus real. Tope, con la misma regla: 4.329 más unos 400.
 */
export const MAX_BYTES_GUION_DEL_FILTRO = 4729;

/**
 * La búsqueda de `/buscar/`, el `<script>` de `src/components/Busqueda.astro` que Astro emite como
 * fichero en `/_astro/` — AD-6, Historia 27.2.
 *
 * Es el segundo guion empaquetado de la v8, y sustituye a la isla en línea de `/buscar/` (que se
 * comía `MAX_BYTES_DE_GUION` con 34 bytes libres). Lo pide solo `/buscar/`, con `<script
 * type="module" src>` detrás del de medición, y lleva dentro, por importación, los rótulos y las
 * opciones de `src/lib/tipoDeResultado.ts`, la parte pura del asentamiento y su vocabulario
 * (`src/lib/medicion.ts`, `src/lib/vocabulario.ts`), los dos ritmos de `src/lib/anuncio.ts`, las
 * frases de `src/lib/busqueda.ts` y las dos pausas de este módulo. Pide Pagefind por `import()`,
 * que **no** cuenta aquí: es otra entrada de la lista, con su tope (`MAX_BYTES_GUION_DE_PAGEFIND`).
 * El tope cuenta el fichero con lo que importe de forma estática —un trozo compartido con el filtro
 * de los Directorios, si el empaquetado lo sacara, también—, y lo vigila
 * `tests/unit/medicion.test.ts` sobre `dist/`.
 *
 * Medido el 2026-10-29: **8.712 bytes** —8.215 del fichero de entrada y 497 del trozo que comparte
 * con el filtro (`anunciar`, `ritmoDeTecleo`, los recuentos y `temaEnFrase`)—, el mismo con o sin
 * punto final de medición, porque no lleva contenido. Unos 1.100 de esos bytes no son de la
 * búsqueda: son el envoltorio con que el empaquetado de Vite rodea todo `import()` dinámico
 * (`__vitePreload`, que precargaría las dependencias del módulo pedido; Pagefind no tiene ninguna
 * que Vite conozca, y la lista va vacía). Vite lo pone siempre que construye para el cliente y no
 * tiene opción que lo quite; se mide aquí para que se vea. Más unos 400 de margen, como los demás
 * topes de la lista.
 *
 * Rederivado tras las dos revisiones de la historia, con la misma regla y como el del filtro: la
 * cuenta de la pausa desde la última tecla, que una pausa cancele la otra, la sugerencia a cero que
 * no pisa un recuento y el recuento que Enter escribe ya lo llevan a **8.912 bytes** (2026-10-29)
 * —8.411 del fichero de entrada y 501 del trozo—. Tope: 8.912 más unos 400.
 *
 * Historia 27.3 — rederivado con la misma regla. El selector de Obra trae a la búsqueda la petición
 * del mapa de rótulos y de `filters()`, la composición de sus opciones (`opcionesDeObra`,
 * `rotuloDeObra` y `recuentoDeCitas`, que se muda al trozo compartido) y la Obra en los filtros,
 * el recuento y el asentamiento: **10.810 bytes** (2026-10-29) —10.258 del fichero de entrada y 552
 * del trozo—. Tope: 10.810 más unos 400. Tras las dos revisiones de la 27.3 —un `filters()` sin el
 * filtro `obra` que cuenta como fallo, la Obra sin título que no se nombra, el reintento del Autor
 * que se sumó a una petición ajena que falló y la frase que no dobla el punto tras un título que ya
 * cierra— mide **11.034 bytes** (2026-10-29): 10.482 del fichero de entrada y 552 del trozo, que no
 * cambia. Tope, con la misma regla: 11.034 más unos 400.
 *
 * Historia 27.4 — rederivado con la misma regla. La búsqueda vive en la dirección: la lectura, la
 * composición, la comparación y la resolución del estado (`estadoDeLaDireccion`,
 * `direccionDeLaBusqueda`, `mismoEstado`, `estadoDeLaEntrada`, `entradaConEstado`,
 * `autorDeLaObra`, `resolverEstado`), las frases de lo que no se puede usar
 * (`avisoDeLaDireccion`), la decisión de cada escritura (`escrituraDelHistorial`), la llegada
 * común a la carga y a `popstate` y la escritura que se adelanta al asentar: **15.087 bytes**
 * (2026-10-29) —14.535 del fichero de entrada y 552 del trozo, que no cambia (el del filtro
 * tampoco)— (el tope de entonces, 15.087 más unos 400, ya no rige). Tras la primera revisión de la
 * 27.4 —la marca en toda entrada con objeto que dice lo que se ve, el reemplazo de la entrada de
 * una llegada al asentar, el salto de ancla que no es llegada y la llegada que deja sin asentar lo
 * de la entrada que se dejó— mide **15.425 bytes** (2026-10-29): 14.873 del fichero de entrada y
 * 552 del trozo (el tope de entonces, 15.825, tampoco rige). Tras la segunda —el salto de ancla
 * reconocido por el fragmento y la búsqueda como estado, la entrada del ancla que se marca, la
 * llegada que deja sin efecto la búsqueda en vuelo y la que pinta campo y selectores mientras
 * espera los datos de su Obra— mide **15.651 bytes** (2026-10-29): 15.099 del fichero de entrada y
 * 552 del trozo, que no cambia (el tope de entonces, 16.051, ya no rige).
 *
 * Historia 27.5 — rederivado con la misma regla. Los resultados llegan de 30 en 30: el bloque de
 * «Mostrar 30 más» que se pone y se quita tras la lista, la fila de resultado sacada a una función
 * que comparten las dos tandas, la escucha del botón con su guarda de vuelo, el foco al primer
 * resultado nuevo, el fallo anunciado en su región con la destrucción del índice y el reintento que
 * repite la búsqueda —con las opciones de Pagefind aplicadas en un solo sitio para las dos
 * búsquedas—, y el rótulo y la frase de `src/lib/busqueda.ts` con `TANDA_DE_RESULTADOS`:
 * **16.740 bytes** (2026-10-29) —16.188 del fichero de entrada y 552 del trozo, que no cambia (el
 * del filtro tampoco)— (el tope de entonces, 17.140, ya no rige). Tras las dos revisiones de la
 * 27.5 —el reintento que sigue del `results` nuevo sin rehacer la búsqueda, el foco al último
 * resultado si ya no trae nada, la destrucción que no cae bajo otra búsqueda en vuelo, la búsqueda
 * que espera la destrucción en curso y el fallo diferido que un reintento logrado ya no escribe—
 * mide **16.893 bytes** (2026-10-29): 16.341 del fichero de entrada y 552 del trozo, que no cambia
 * (el tope de entonces, 17.293, ya no rige).
 *
 * Historia 27.7 — rederivado con la misma regla. La búsqueda que no puede correr pinta el aviso del
 * fallo: retirar el aviso previo al arrancar, clonar una vez la plantilla del fallo, ponerlo y
 * quitarlo (`mostrarFallo`, `quitarFallo`) desde el fallo de `buscar`, `sinDatos`, `pintar` y la
 * búsqueda vacía, con la frase que anuncia la región (`ANUNCIO_DEL_FALLO_DE_LA_BUSQUEDA`, de
 * `src/lib/busqueda.ts`): **17.896 bytes** (2026-10-29), el fichero de entrada con el trozo de
 * `recuentos`, medidos por `tests/unit/medicion.test.ts`. Tope de entonces, con la misma regla:
 * 17.896 más unos 400 (18.296, que ya no rige).
 *
 * Historia 35.5 — rederivado con la misma regla. El Personaje en el estado de `/buscar/`
 * (`personaje=`), el grupo «Personajes» del selector de Autor —el dueño elegido sale del grupo de la
 * opción—, la clave de dueño del mapa de rótulos (`claveDelDueño`, `dueñoDeLaObra`, `ofreceLaObra`)
 * y la resolución con sus descartes nuevos: **19.211 bytes** (2026-11-13), 18.588 del fichero de
 * entrada y 623 del trozo de `recuentos`, medidos sobre el Corpus real. **Tope vigente**: 19.211 más
 * unos 400.
 */
export const MAX_BYTES_GUION_DE_LA_BUSQUEDA = 19611;

/**
 * Tope del guion de copiar la Referencia de la Página de Obra — Historia 32.5, AD-6, AD-9.
 *
 * Es el `<script>` procesado de `src/islands/CopiarReferencia.astro`, que la página 1 de toda Obra
 * pide con `<script type="module" src>`: pone la fecha de consulta del visitante en las tres
 * Referencias de «Cómo citar», enseña los botones, copia, anuncia «Copiado.» y pide
 * `copiado-de-referencia`. Cuenta los bytes UTF-8 sin comprimir del fichero y de sus trozos, como
 * los demás topes de la lista cerrada (`src/lib/guiones.ts`), y lo vigila
 * `tests/unit/medicion.test.ts` sobre `dist/`.
 *
 * Medido el 2026-11-08: **1.653 bytes** —1.349 del fichero de entrada y 304 del trozo `anuncio` que
 * comparte con el filtro y la búsqueda—, el mismo en toda página 1 de Obra y con o sin punto final de
 * medición, porque no lleva contenido. Más unos 400 de margen, como los demás topes de la lista. La
 * medida cuenta con que el guion importa solo hojas —`src/lib/fechaDeConsulta.ts` y
 * `src/lib/anuncio.ts`— y el nombre del evento solo por su tipo: importando `fechaDeConsulta` de
 * `src/lib/atribucion.ts` arrastraba el grafo de las Obras, las superficies y la tabla de eventos
 * del vocabulario, en un trozo compartido con la búsqueda, y medía 4.369.
 */
export const MAX_BYTES_GUION_DE_COPIAR_REFERENCIA = 2053;

/**
 * La pausa de tecleo, en milisegundos — AD-9, UX-DR58, UX-DR86, Historia 26.6.
 *
 * Es el **segundo ritmo** de los mensajes de estado (`ritmoDeTecleo` en `src/lib/anuncio.ts`):
 * lo que cambia mientras el visitante teclea —el recuento del filtro de los Directorios— se
 * anuncia cuando lleva esta pausa sin teclear, y solo si la frase cambió. La lista se repinta al
 * momento; la frase llega después, para que el lector de pantalla no diga una cifra por tecla.
 * La reutiliza `/buscar/` en la Épica 27. `DESIGN.md` dice «unos 700 ms».
 */
export const PAUSA_DE_TECLEO_MS = 700;

/**
 * La pausa de los selectores de `/buscar/`, en milisegundos — Historia 27.2, UX-DR88.
 *
 * Cada `change` o `input` de un selector de filtro (Autor, Tema) la reinicia, y la búsqueda se
 * rehace **una vez** al cumplirse: recorrer el selector con las flechas del teclado, que en un
 * `select` nativo cerrado cambia el valor con cada pulsación, no lanza una búsqueda por opción.
 * El recuento de esa búsqueda se escribe al llegar, sin otra espera. Enviar el formulario (Enter)
 * cancela esta pausa y la del tecleo y busca el estado de ese momento. Vive junto a la del tecleo
 * porque son las dos esperas de los mensajes de estado de la búsqueda.
 */
export const PAUSA_DE_LOS_SELECTORES_MS = 400;

/**
 * Cuántos resultados pinta `/buscar/` de cada vez — AD-9, FR-7, UX-DR90, UX-DR112, Historia 27.5.
 *
 * La primera tanda son los `TANDA_DE_RESULTADOS` primeros del `results` de Pagefind; el resto se
 * pide con «Mostrar 30 más» (o «Mostrar las {n} que faltan», «Mostrar la que falta»: el rótulo lo
 * compone `rotuloDeMostrarMas` de `src/lib/busqueda.ts` con esta cifra), un botón bajo la lista
 * que pide los `data()` de la tanda siguiente del **mismo** `results` y los añade sin repintar. Ni
 * desplazamiento infinito ni páginas: la tanda la pide un gesto. Hasta la 27.5 la isla cortaba en
 * un `30` literal y quien buscaba a un Autor con 222 Citas no llegaba a la 31. Vive junto a las dos
 * pausas porque es el tercer número de comportamiento de la búsqueda, y un solo dueño: ni la isla
 * ni las pruebas lo escriben.
 */
export const TANDA_DE_RESULTADOS = 30;

/**
 * Cuántos Autores destacados ofrece la búsqueda sin resultados — AD-9, FR-8, UX-DR62, Historia 27.6.
 *
 * Los elige `autoresDestacados` de `src/lib/publicado.ts`: los que más Citas publicadas tienen, con
 * el suelo de `SUELO_TRADICION_LATINOAMERICANA` aplicado sobre los que cuentan para él, y se
 * presentan en el orden del Directorio de Autores. Hasta la 27.6 la salida de `/buscar/` cortaba la
 * lista alfabética en un `8` literal, sin regla. La misma cifra la reutiliza la portada en la 28.4:
 * un solo dueño para las dos superficies, y ninguna lo escribe.
 */
export const AUTORES_DESTACADOS = 8;

/**
 * Cuántas Obras enseña la portada cada jornada — AD-9, AD-12, FR-55, UX-DR56, Historia 28.3.
 *
 * Las elige `obrasDelDia` de `src/lib/citaDelDia.ts` entre las indexables, de Autores distintos
 * mientras haya tantos Autores con Obras como este número (con menos, una por Autor), y la ventana
 * avanza cada jornada tantos puestos como Obras salen. Es la cifra de «seis Obras de seis Autores»
 * de la portada de retorno: ni la función, ni la página, ni las pruebas la escriben.
 */
export const OBRAS_DE_LA_PORTADA = 6;

/**
 * Lo que GitHub Pages admite por sitio publicado: 1 GB, leído en decimal, la lectura estricta.
 *
 * **No es un tope del sitio** desde el 2026-12-28: el dominio lo sirve Cloudflare, que no limita el
 * peso total. Es hasta dónde hay vuelta atrás. Por encima, `npm run build` avisa y sigue, y el flujo
 * de publicación deja de desplegar en GitHub Pages (`.github/workflows/publicar.yml`, que repite la
 * cifra; una prueba fija que son la misma). El tope de 900 MiB que paraba la construcción lo quitó
 * Héctor ese mismo día (DESPLIEGUE.md §8).
 */
export const TECHO_DE_PESO_DE_GITHUB_PAGES = 1_000_000_000;

/**
 * El número de ficheros que admite Cloudflare Workers de pago por versión publicada.
 *
 * Lo pone el alojamiento (DESPLIEGUE.md §8), que no limita el peso total. El plan gratuito admite
 * 20.000 y el sitio ya no cabe en él. Cuenta ficheros, no directorios.
 */
export const TECHO_DE_FICHEROS_DEL_ALOJAMIENTO = 100_000;

/**
 * Ficheros de `dist/` a partir de los cuales el build avisa, y por encima de los cuales se
 * detiene: igualar el aviso no avisa, igualar el tope no rompe. Es el único tope que para el build.
 *
 * El 2026-12-28, con 12.521 Citas, `dist/` traía 52.284 ficheros. La siembra de diciembre sumó unos
 * 4,4 por Cita, contando sus Autores, Obras y Tarjetas: el aviso salta hacia las 18.700 Citas y el
 * tope hacia las 22.100. **Son valores propuestos: los confirma o los cambia Héctor.**
 */
export const AVISO_DE_FICHEROS_DE_DIST = 80_000;
export const TOPE_DE_FICHEROS_DE_DIST = 95_000;

/**
 * PNG de `dist/` por encima de los cuales el build avisa — Historia 24.2, AD-16.
 *
 * Es el disparador de la deuda declarada de AD-16: las Tarjetas Sociales se rasterizan en cada
 * build, sin caché, y el día que su número pase de aquí toca pagar esa caché. Es un recuento y
 * no un tiempo porque un veredicto del build es función del commit (AD-12). Pasarlo avisa y
 * nunca rompe.
 *
 * **Sin poner, y a propósito**: el valor lo fija Héctor en un diff visible. `undefined`
 * significa eso: el paso final informa del número de PNG —5.116 el 2026-10-24— y dice que no
 * tiene tope, en vez de inventárselo.
 */
export const TOPE_DE_PNG_DE_DIST: number | undefined = undefined;

/**
 * Bytes del HTML de `/obras/` por encima de los cuales el build avisa — Historia 26.4, AD-9.
 *
 * El Directorio de Obras es una sola página, sin 2+, con todas las Obras publicadas: crece con
 * cada Obra nueva, y paginarlo está aplazado. Este tope es lo que lo reabre. Mide los bytes de
 * `dist/obras/index.html` tal como sale de Astro, en `astro:build:done`
 * (`integraciones/directorios.ts`). Pasarlo **avisa y nunca rompe**: el build termina con 0,
 * con el tamaño medido y «reabre paginar `/obras/`»; qué hacer lo decide Héctor.
 *
 * El valor es lo medido sobre `npm run build` el 2026-10-28 —230.455 bytes, con 517 Obras
 * publicadas— más un 25 % (288.069), redondeado arriba a 10 KiB: 290 KiB. La medida va también
 * en el mensaje del commit que lo fija.
 */
export const MAX_BYTES_DEL_DIRECTORIO_DE_OBRAS = 290 * 1024;

/**
 * Bytes de los filtros de Pagefind más el mapa de rótulos de las Obras por encima de los cuales el
 * build avisa — Historia 27.3, AD-9, AD-11.
 *
 * Es **una sola cifra** porque la isla de `/buscar/` los pide juntos al elegir un Autor
 * (`filters()` y `/buscar/obras.json`), y trocearlos —por Autor— es la misma decisión aplazada para
 * los dos. Lo mide el paso final de `npm run build`, después de Pagefind (`integraciones/peso.ts`,
 * con la decisión en `tools/lib/peso.ts`): la suma de `dist/pagefind/filter/**` y
 * `dist/buscar/obras.json`. Pasarlo **avisa y nunca rompe**; el parte da las dos partes para que se
 * vea cuál crece, y si falta una no suma ni escribe cero.
 *
 * Son **bytes en disco**, no bytes transferidos: los `.pf_filter` de Pagefind ya se escriben
 * comprimidos, y el mapa se escribe en claro y lo comprime el anfitrión al servirlo. La suma es
 * por eso una cota por arriba de lo que descarga la isla, y sirve para ver crecer lo desplegado
 * entre construcciones, no para estimar la transferencia.
 *
 * El 2026-10-17 los filtros medían unos 41 KB. El valor es lo medido sobre `npm run build` el
 * 2026-10-29 —97.018 bytes: 52.625 de los filtros, en 4 ficheros, y 44.393 del mapa, con 517 Obras
 * de 135 Autores; los filtros varían unos cien bytes de una construcción a otra con el mismo
 * Corpus— más un 25 % (121.273), redondeado arriba a 10 KiB, con la regla de
 * `MAX_BYTES_DEL_DIRECTORIO_DE_OBRAS`: 120 KiB.
 */
export const AVISO_DE_BYTES_DE_FILTROS_Y_MAPA = 120 * 1024;

/**
 * El ancho de cada rango de la clave de orden de la búsqueda — Historia 27.1, AD-25, AD-9.
 *
 * Toda Página de Cita lleva `data-pagefind-sort="orden:NNNNNNNN"`, que compone `clavesDeOrden`
 * de `src/lib/obras.ts` como `a·B + p`: `a` es la posición del Autor en el orden del Directorio
 * y `p` la de la Cita dentro de su Autor (sus Obras en el orden de su lista de obras, cada una en
 * el del libro, y al final las que no tienen Obra). `B` es este número.
 *
 * **Por qué 4096 y dos rangos, y no tres.** Pagefind 1.5.2 ordena las claves numéricas como
 * `f32`, que representa exactos los enteros solo hasta 2^24 = 16.777.216: por encima, dos claves
 * vecinas empatan y el orden se pierde sin que nada falle. Un 3+2+3 decimal (Autor, Obra, posición
 * en el libro) llega a ~17,1 millones y ya empata; tres campos binarios no caben con holgura (hoy
 * 135 Autores, 57 Obras y 231 Citas por Obra como máximos). Con dos de 2^12 toda clave queda
 * por debajo de `B²` = 2^24, exacta por construcción. Holgura el 2026-10-29: 30× en Autores (135)
 * y 13× en Citas de un Autor (308).
 *
 * Un rango cuyo recuento llega a este número —4096 Autores, o 4096 Citas de un Autor— **rompe
 * el build** nombrando el rango («Autor» o «posición dentro de {slug}»), el recuento y el tope;
 * es el mismo «≥» con que avisa `AVISO_DE_RANGO_DE_LA_CLAVE_DE_ORDEN`. Así caben `B − 1`
 * posiciones por rango, y la clave mayor que llega a salir es `(B − 2)·B + (B − 2)` = 16.773.118. Subirlo no es una opción:
 * 4096² ya es el techo de `f32`. Lo que lo reabre es trocear la clave, o cambiar de rangos.
 */
export const MAX_POR_RANGO_DE_LA_CLAVE_DE_ORDEN = 4096;

/**
 * El recuento de un rango de la clave de orden a partir del cual el build avisa — Historia 27.1.
 *
 * Es el aviso previo a `MAX_POR_RANGO_DE_LA_CLAVE_DE_ORDEN`, al modo del de la 24.2 con el peso de
 * `dist/`: avisa por `console.warn` nombrando el rango y su recuento, y nunca rompe.
 *
 * **Sin poner, y a propósito**: es un listón, y el listón lo pone Héctor en un diff visible.
 * `undefined` significa eso: no avisa, y el tope sigue rompiendo.
 */
export const AVISO_DE_RANGO_DE_LA_CLAVE_DE_ORDEN: number | undefined = undefined;

/**
 * Filas que D1 deja escribir al día en el plan gratuito — AD-9, AD-13, Historia 23.2.
 *
 * Es la cuota de escritura de «Cuotas del receptor» de la espina, y no la decide nadie del
 * proyecto: la pone Cloudflare. Cada índice cuenta una fila más, así que una inserción en
 * `eventos`, con sus dos índices, gasta tres. La usa `npm run medicion -- desplegar` antes de
 * barajar el `rowid`, que reescribe cada fila y sus dos entradas de índice: si lo escrito en el
 * día más el barajado no cabe, no baraja, lo dice con las cifras y sale con 1 —se repite otro
 * día, nunca troceado—. Si el proyecto pasa al plan de pago, cambia aquí y en ningún otro sitio.
 */
export const CUOTA_DE_FILAS_ESCRITAS_POR_DIA_EN_D1 = 100_000;

/**
 * Filas que D1 deja leer al día en el plan gratuito, **por cuenta** — AD-9, AD-14, Historia 23.13.
 *
 * La tercera cuota de «Cuotas del receptor» de la espina, y tampoco la decide el proyecto: 5
 * millones. **Es de la cuenta, no de una base**: D1 suma las filas leídas de todas las bases de la
 * cuenta de Cloudflare, y `d1 info` da solo las de la medición. Por eso la cuenta aloja una sola
 * base D1, la de la medición (Héctor, 2026-10-31), y crear otra reabre la regla. Cada índice que
 * una consulta recorre cuenta también. Pasada, las consultas fallan hasta las 00:00 UTC.
 *
 * La juzgan, antes de leer más que el `COUNT(*)` que da las filas de la tabla, las tres órdenes de
 * `tools/` que recorren `eventos` —`npm run medicion` (la lectura), `desplegar` y `comprobar`—,
 * con el juez de `tools/lib/medicion.ts`: si no cabe su coste más otro tanto de lo leído en 24 h,
 * salen con 1 y se repiten otro día. Si el proyecto pasa al plan de pago, cambia aquí, en un diff
 * visible, y en ningún otro sitio.
 */
export const CUOTA_DE_FILAS_LEIDAS_POR_DIA_EN_D1 = 5_000_000;

/**
 * Bytes que D1 admite por base en el plan gratuito — AD-9, Historia 23.10.
 *
 * La otra cuota de «Cuotas del receptor» de la espina, y tampoco la decide el proyecto: 500 MB.
 * Se escribe en bytes decimales, `500 * 1000 * 1000`, que es la lectura más estrecha de «500 MB»:
 * con 500 MiB el aviso llegaría tarde. La lectura de la línea base compara con ella el
 * `database_size` de `d1 info`; pasada, las escrituras fallan y el Worker lo calla. Si el proyecto
 * pasa al plan de pago, cambia aquí y en ningún otro sitio.
 */
export const CUOTA_DE_BYTES_POR_BASE_EN_D1 = 500 * 1000 * 1000;

/**
 * Milisegundos de visibilidad acumulada tras los que una carga cuenta como leída — AD-9, AD-13,
 * FR-56, Historia 23.5.
 *
 * Es la mitad «por tiempo» de la Lectura: el fichero de medición (`guionDeMedicion`) emite una
 * `lectura` cuando la página lleva este tiempo visible —sumando los ratos en que lo está, con
 * `visibilitychange`— o antes, a la primera interacción. El valor, 8 s, lo dan FR-56 y AD-13.
 *
 * **Cuenta desde que el fichero se activa**, no desde que empezó la navegación: el fichero llega
 * con `defer`, y una página prerenderizada no cuenta hasta verse. Peca por defecto: una carga
 * vista algo más de 8 s puede quedarse sin lectura por tiempo, pero ninguna carga visible menos
 * de 8 s la tiene por tiempo (por una interacción, sí).
 *
 * Cambiarlo cambia qué es una Lectura: es una entrada de `CORTES_DE_SERIE_DECLARADOS`, con su
 * constante de despliegue, y repite la línea base, y lo decide Héctor tras la comparación por
 * firma. Viaja dentro del fichero, así que moverlo cambia también su versión.
 */
export const MIN_MS_VISIBLES_PARA_LA_LECTURA = 8_000;

/**
 * Citas publicadas **resueltas** que necesita una Colección para publicarse — FR de la
 * Épica 12, §14.4 del PRD.
 *
 * **VALOR PROVISIONAL.** El PRD deja este umbral abierto a propósito y dice de dónde
 * saldrá el definitivo: de curar las tres o cuatro primeras Colecciones y ver cuántas
 * Citas reúne de verdad un criterio editorial que merezca página. Hasta entonces esto es
 * un marcador de posición con nombre, no una decisión tomada.
 *
 * Arranca igual que `MIN_CITAS_POR_TEMA` porque las dos superficies alimentan la misma
 * contra-métrica —la mediana de Citas por agregación publicada— y empezar igualadas
 * garantiza que una Colección no pueda hundir esa mediana por debajo de lo que un Tema ya
 * puede. Es el arranque prudente: la vía barata de multiplicar páginas indexables es
 * fabricar Colecciones de cinco Citas, y este número existe para cerrarla. El definitivo
 * puede bajar —una Colección es curada a mano y no acumula por deriva como un Tema— pero
 * esa rebaja se decide con Colecciones curadas delante, no aquí.
 *
 * Se aplica al recuento **resuelto**, jamás al declarado: quien lo aplica es
 * `coleccionesPublicadas` en `src/lib/publicado.ts` (AD-11), y es el único sitio **que
 * decide qué se publica**.
 *
 * La precisión no es un matiz: desde la Historia 12.4 hay otros dos lectores de este número
 * —`huecoDeColeccion`, que dice cuántas Citas le faltan a una Colección, y las órdenes que
 * lo escriben en su informe—. Ninguno filtra nada ni genera ninguna ruta: informan. Que
 * lean el mismo número es justamente lo que hace que «le faltan cuatro» y «no se publica»
 * hablen de lo mismo; lo que estaría mal es que decidieran con él.
 */
export const MIN_CITAS_POR_COLECCION = 15;

/**
 * Caracteres que puede medir el criterio de una Colección — Historia 12.3.
 *
 * El criterio no es solo texto de la página: la Página de Colección lo emite **tal cual**
 * como su `<meta name="description">` y como su `og:description`, porque NFR-12 prohíbe
 * que el sistema altere lo que el editor guardó. Eso deja una sola forma sana de acotarlo:
 * en la puerta de admisión, donde el editor todavía lo está escribiendo y puede arreglarlo,
 * y no en la página, donde recortarlo sería reescribirlo.
 *
 * 160 es el punto a partir del cual una descripción se corta con puntos suspensivos en los
 * resultados de búsqueda. Un criterio que no cabe ahí no se publica entero, y entonces la
 * página anuncia media razón de existir. Es holgado para lo que el campo pide —una frase
 * que diga por qué estas Citas están juntas—: el de partida mide setenta y cuatro.
 *
 * Si algún día el criterio necesita más aire como texto editorial, lo que hay que cambiar
 * **no** es este número sino dejar de usarlo literalmente como descripción. Esa es una
 * decisión de diseño, y así se toma mirándola, no desbordando en silencio.
 */
export const MAX_CARACTERES_CRITERIO = 160;

/**
 * Caracteres que puede medir la `nota` de una Ficha de Obra — Historia 22.6, UX-DR44.
 *
 * La nota es la única frase escrita a mano que publica la Página de Obra, y la escribe Héctor:
 * ninguna orden la rellena. Se acota en la puerta de admisión por la misma razón que el
 * criterio de una Colección —recortarla en la página sería reescribir lo que el editor
 * guardó (NFR-12)—, y con el mismo número: una frase, no una sinopsis (FR-51). Se mide en
 * puntos de código el texto **tras recortar** los espacios de los extremos, sin recortar el
 * valor.
 */
export const MAX_CARACTERES_NOTA_DE_OBRA = 160;

/**
 * Proporción de palabras con señales de OCR roto que un texto puede traer — Historia 11.5.
 *
 * **VALOR PROVISIONAL**, y conviene decir de qué sale. Sale de **un solo documento
 * corrupto**, el *Apéndice a Mis últimas tradiciones peruanas* de Palma que la primera
 * sesión de sembrado recuperó, más los cincuenta y cinco documentos sanos que el Corpus
 * tiene versionados. Cuando haya más corruptos habrá que moverlo, y moverlo será una
 * decisión visible en el diff, que es para lo que este módulo existe.
 *
 * De dónde sale el 2 %. Medidos los documentos sanos con `src/lib/legibilidad.ts` —Gracián,
 * Rodó, Montalvo, el Quijote entero de Gutenberg, Machado, Sor Juana, Séneca, Unamuno,
 * González Prada: unas 450.000 palabras— el corpus sano entero dispara **dos** señales, y
 * el peor documento se queda en el 0,49 % (una página de índice de 204 palabras). Las
 * frases reales del documento de Palma se van del 5 % para arriba. Entre 0,49 y 5 hay
 * sitio de sobra, y 2 deja un margen de cuatro veces sobre lo peor que se ha visto sano.
 *
 * El mismo número mide un documento entero y una candidata suelta, y eso no es un descuido
 * sino el efecto que se busca: en un documento de diez mil palabras un tropiezo aislado no
 * mueve la aguja, y en una candidata de treinta —el largo que la extracción admite— uno
 * solo la condena. Un documento no se juzga por su peor renglón; una Cita sí, porque se
 * publica entera y con la firma de su Autor.
 *
 * Quien lo aplica es `tools/lib/extraccion.ts`, en la extracción y no en la puerta literal
 * de la Historia 11.2: son dos puertas que miden cosas distintas —que no nos hayamos
 * inventado el texto, y que la edición de la que salió se pueda leer— y juntarlas dejaría
 * un solo mensaje de error para dos averías.
 */
export const MAX_PROPORCION_ILEGIBLE = 0.02;

/**
 * Los cuatro Umbrales de Activación de los Modelos de Ingreso — Épica 14, AD-9, AD-21.
 *
 * Están aquí y en ningún otro sitio: ni en el mando de `tools/`, ni en el paso de CI, ni
 * en ninguna página. Quien los cruza con el estado de cada Modelo es `src/lib/ingreso.ts`,
 * que es el dueño único de ese estado; estos números son solo el número.
 *
 * El orden en el que se encienden no es por ingreso esperado sino por **coste sobre el
 * producto**: primero lo que no cuesta nada y último lo que degrada superficie. De ahí que
 * publicidad pida diez veces más sesiones que la afiliación.
 *
 * Y ojo con lo que un número aquí **no** dice: que cruzarlo encienda nada. En la afiliación
 * dispara la solicitud de la cuenta, que es un acto con reloj propio. Eso lo declara cada
 * Modelo en `ingreso.ts`, no este fichero.
 */

/**
 * Sesiones orgánicas al mes que activan la **afiliación de libros** — Épica 14.
 *
 * Mide sesiones, no sesiones monetizables, y la diferencia está abierta a propósito: en
 * América solo hay programa de Amazon Afiliados en EEUU, Canadá, Brasil y México, y con el
 * suelo del 40 % de Autores de tradición latinoamericana buena parte del tráfico no es
 * monetizable por afiliación de producto físico. El número se deja como está hasta que esa
 * cuestión se decida; cambiarlo antes sería fingir que ya se decidió.
 */
export const SESIONES_PARA_AFILIACION = 2000;

/** Sesiones orgánicas al mes que activan el **producto propio** — Épica 14. */
export const SESIONES_PARA_PRODUCTO_PROPIO = 5000;

/**
 * Sesiones orgánicas al mes que activan la **publicidad acotada** — Épica 14.
 *
 * El más alto de los tres porque es el único que degrada la superficie que produce el
 * ingreso. La contra-métrica que lo vigila —rebote de la Página de Cita y tiempo hasta el
 * contenido— es la razón de que encender sea un gesto humano y reversible.
 */
export const SESIONES_PARA_PUBLICIDAD = 25000;

/**
 * El Umbral de las **donaciones**, que no es un número — Épica 14, LC-1…LC-4.
 *
 * Se declara como lista de condiciones y no como cifra porque no lo es: son las cuatro
 * Condiciones de Lanzamiento verificadas. Escribirlo como número —«0 sesiones», «cuando
 * toque»— habría metido las donaciones en la misma casilla que las otras tres y con ella la
 * equivalencia «cruzado ⇒ encender», que no vale para las cuatro filas.
 *
 * Quién las verifica: el dueño, ejecutando `DESPLIEGUE.md`. Ningún agente y ninguna orden
 * abren esa puerta. Hoy LC-4 sigue abierta.
 */
export const CONDICIONES_PARA_DONACIONES = ['LC-1', 'LC-2', 'LC-3', 'LC-4'] as const;

/**
 * La **Meta de Corpus** — el listón agresivo de la v4, decidido por Héctor el 24/08/2026.
 *
 * Estos cuatro números no son umbrales de publicación: son una **ambición**. La diferencia
 * importa y por eso viven juntos y separados de los de arriba. `MIN_CITAS_POR_TEMA` decide
 * si una página existe para el visitante; esto decide cuánto le falta al Corpus para ser lo
 * que se quiere que sea. Un umbral que se mueve rompe páginas publicadas; una meta que se
 * mueve solo cambia a qué se dedica la próxima sesión.
 *
 * De dónde salen. El Corpus del 24/08/2026 tenía 252 Citas, 8 Temas, 17 Autores y ninguna
 * Colección, y `objetivoDeSesion` devolvía «no hay hueco que cerrar»: los criterios de la
 * Historia 11.4 estaban **cumplidos** y el bucle autónomo se quedaba sin trabajo derivable.
 * La meta existe para que vuelva a haberlo, y su tamaño sale de lo que ya está en el
 * repositorio: **59 documentos de Fuente versionados, 489.690 palabras**, de los que solo
 * han salido esas 252 Citas.
 *
 * Quien las cruza con el estado es `meta.ts`, y nadie más. Ninguna de las cuatro filtra
 * nada ni decide qué se publica: eso sigue siendo de `publicado.ts` (AD-11).
 */

/**
 * Citas publicadas a las que aspira el Corpus — Meta de Corpus v4.
 *
 * Mil sobre 489.690 palabras recuperadas es una Cita por cada 490 palabras, y hoy la
 * proporción real es una por cada 1.943. No es, por tanto, una cifra que pida recuperar
 * mucho más: pide **exprimir lo que ya está**, que es exactamente lo que estaba sin hacer.
 */
export const META_CITAS_PUBLICADAS = 1000;

/**
 * Temas publicados a los que aspira el Corpus — Meta de Corpus v4.
 *
 * La Página de Tema es la superficie con forma de consulta —«frases sobre la amistad»— y
 * ocho es una red muy pequeña para un sitio que vive de la cola larga. Veinticuatro Temas a
 * `MIN_CITAS_POR_TEMA` son 360 Citas colocadas como mínimo, holgadamente por debajo de la
 * meta de volumen: la anchura cabe dentro del fondo y no compite con él.
 *
 * Cuenta Temas **publicados**, no declarados. Un Tema con cuatro Citas no es una página que
 * exista para nadie, y contarlo aquí dejaría la meta alcanzable abriendo ficheros vacíos.
 */
export const META_TEMAS_PUBLICADOS = 24;

/**
 * Autores en el Corpus a los que aspira — Meta de Corpus v4.
 *
 * Treinta y cinco es el doble largo de los diecisiete de hoy, y va atado al techo de
 * concentración: es el censo que hace falta para que ningún Autor tenga que cargar con más
 * del `TECHO_CONCENTRACION_POR_AUTOR`. Con treinta y cinco Autores, el reparto plano es el
 * 2,9 % cada uno — el techo del 15 % deja sitio de sobra para que unos pesen más que otros
 * sin que ninguno sea el Corpus entero.
 *
 * Sigue sin decir **a quién**: el `SUELO_TRADICION_LATINOAMERICANA` caracteriza por
 * tradición y esta cifra solo cuenta. Quién entra es del editor, y ninguna meta lo delega.
 */
export const META_AUTORES = 35;

/**
 * Colecciones publicadas a las que aspira el Corpus — Meta de Corpus v4.
 *
 * Es el tramo más barato de los cuatro y por eso va primero en el escalonado: una Colección
 * **no siembra nada**. Se cura sobre Citas ya publicadas, así que doce Colecciones son doce
 * superficies indexables nuevas a coste de curación y con cero riesgo editorial.
 *
 * Doce y no más porque `MIN_CITAS_POR_COLECCION` son 15 y las 252 Citas de partida dan para
 * eso sin que la mediana de Citas por agregación publicada se hunda, que es la
 * contra-métrica que ese umbral vigila. Cuando el volumen suba, esta cifra puede subir; lo
 * que no puede es subir antes que él.
 */
export const META_COLECCIONES_PUBLICADAS = 12;

/**
 * Porcentaje de las Citas del Corpus que puede aportar **un solo Autor** — Meta de Corpus v4.
 *
 * Es el número que impide que la meta de volumen se cumpla por el camino fácil. El 24/08/2026
 * Gracián aportaba **114 de 252 Citas, el 45,2 %**, y no por decisión editorial ninguna: el
 * *Oráculo manual* son trescientos aforismos ya troceados, y Machado hay que leerlo entero
 * para sacar seis. Es literalmente el sesgo que `objetivo.ts` describe —«un agente que
 * siembra sin supervisión deriva hacia lo que es más fácil de encontrar»— materializado en
 * una cifra. Sin techo, mil Citas se alcanzan minando más Gracián.
 *
 * **VALOR PROVISIONAL.** Sale de cruzar `META_AUTORES` con lo que se considera un Corpus que
 * no es la antología de nadie: con 35 Autores el reparto plano es el 2,9 %, y 15 deja que el
 * más representado pese cinco veces la media sin ser el Corpus. Cuando haya treinta Autores
 * de verdad se sabrá si sobra o falta, y moverlo será un diff visible.
 *
 * Cómo se cierra, que no es evidente: **diluyendo, nunca quitando**. Una Cita publicada no se
 * despublica, así que el hueco que este techo declara se mide en Citas de **otros** Autores.
 * Con Gracián en 114 y un techo del 15 %, el Corpus tiene que llegar a 760 Citas para que su
 * peso baje solo — y de ahí sale buena parte de la meta de volumen.
 */
export const TECHO_CONCENTRACION_POR_AUTOR = 15;

/**
 * Caracteres que necesita una Cita para que su **contención** dentro de otra cuente como
 * posible duplicado — Historia 15.2.
 *
 * El detector de duplicados de la Historia 1.6 compara formas canónicas **iguales**, y eso deja
 * pasar el caso que de verdad ocurre: la misma sentencia publicada dos veces, una entera y otra
 * recortada. Pasó en el Corpus el 25/08/2026 con «la diligencia es madre de la buena ventura» y
 * su versión larga; el sitio quedó con dos URL que solo se diferenciaban en un dígito, porque
 * `slugLibre` resolvió la colisión renombrando en silencio y el informe dijo «cero duplicados».
 *
 * De dónde sale el número, y por qué hay número. Sin suelo, cualquier Cita corta quedaría
 * atrapada por cualquier Cita larga que contuviese sus palabras —«Yo sé quién soy» mide 13
 * caracteres canónicos y cabe en media literatura—, y un aviso que salta de más es un aviso que
 * el editor aprende a ignorar, que es peor que no tenerlo. Cuarenta es holgado para lo que hay
 * que atrapar: el caso real medía **41**, y las sentencias breves del Corpus —«Yo sé quién soy»,
 * «paciencia y barajar», «Aún hay sol en las bardas»— se quedan todas por debajo.
 *
 * **VALOR PROVISIONAL**, como los demás de su clase: sale de **un solo caso observado**. Cuando
 * haya un segundo se sabrá si sobra o falta, y moverlo será una decisión visible en el diff.
 */
export const MIN_CARACTERES_PARA_CONTENCION = 40;

/**
 * Los pesos del orden de revisión — Historia 19.6.
 *
 * `corpus/_revision/` guardaba **21.021 candidatas** el 07/09/2026 y la cola las servía
 * ordenadas por slug, que es por la primera palabra de la frase: respecto a si la Cita
 * vale, azar. Estos pesos la ordenan.
 *
 * ## Por qué un orden admite señales que una puerta no
 *
 * `tools/lib/extraccion.ts` fija el listón de la casa para una **puerta**: sólo entra la
 * señal que no muerde **ninguna** Cita publicada. Es el listón correcto ahí, porque una
 * puerta destruye —lo que muerde no vuelve— y descartar a Góngora en silencio es el
 * peligro que `deferred-work.md` lleva sesiones nombrando.
 *
 * Un orden no destruye: **coloca**. Lo que baja sigue listado, sigue contado y sigue
 * revisable. Por eso el listón aquí no es «no morder ninguna» sino **separar**, y por eso
 * la vocal acentuada suelta —que muerde 89 Citas publicadas y como puerta sería un
 * desastre— sirve perfectamente para colocar.
 *
 * ## De dónde salen los números
 *
 * Medido el 07/09/2026 sobre **1.642 Citas publicadas y 21.021 candidatas**: la proporción
 * de cada conjunto que lleva la señal, y la razón entre ambas. Cuanto más baja la razón,
 * más separa la señal, y más pesa.
 *
 * Y dos que se midieron y **no** están, porque son las que yo habría dado por buenas sin
 * medir. La **longitud**: mediana de 108 caracteres en lo publicado y 122 en lo candidato,
 * con los cuartiles solapados; no discrimina. Y **abrir en minúscula**, que apunta al revés
 * de lo que suponía: 2,1 % de las publicadas contra 0,5 % de las candidatas.
 *
 * **VALORES PROVISIONALES**, como los demás de su clase: salen de una sola medición contra
 * el Corpus de hoy. Cuando el Corpus sea otro habrá que volver a medir, y moverlos será un
 * diff visible.
 */

/** Lleva cifra: **0,0 %** de las publicadas, 3,3 % de las candidatas. Ninguna Cita del Corpus lleva un dígito. */
export const PESO_CIFRA_EN_CANDIDATA = 4;

/**
 * Inicial de nombre abreviada —«lo que escribió S.», «tuvo que sufrir M.»—: **0,0 %** de las
 * publicadas, 0,9 % de las candidatas.
 *
 * Ninguna de las 1.642 Citas del Corpus lleva una letra suelta con punto. En la edición de
 * Antonio Sancha son la firma del aparato: el traductor abrevia al autor que cita. Pesa como
 * la cifra porque separa igual de limpio, aunque atrape menos.
 */
export const PESO_INICIAL_ABREVIADA = 4;

/** Abre en conjunción o deíctico —«y», «pero», «esto»—: 1,8 % contra 8,7 %, razón 0,20. La frase colgaba de la anterior. */
export const PESO_ABRE_ENCADENADA = 3;

/**
 * Comillas de cualquier clase: 0,6 % de las publicadas, **5,3 %** de las candidatas, razón 0,11.
 *
 * `esTrozoDeCitaAjena` ya cierra la puerta a la comilla **sin pareja**, que es un corte mal
 * hecho. Ésta es otra cosa y por eso pesa en vez de cerrar: la comilla emparejada es el Autor
 * —o su traductor— citando a un tercero, y lo que se entrecomilla no es del Autor. A veces la
 * frase vale igual, y de ahí que baje en lugar de desaparecer.
 */
export const PESO_COMILLAS_EN_CANDIDATA = 3;

/** Lleva paréntesis o corchete: 0,6 % contra 1,8 %, razón 0,34. Casi siempre es el aparato del editor. */
export const PESO_PARENTESIS_EN_CANDIDATA = 2;

/** Vocal acentuada suelta —«á», «ó», «é»—: 5,4 % contra 16,0 %, razón 0,34. Ortografía de época, no basura: por eso pesa y no cierra. */
export const PESO_VOCAL_SUELTA = 2;

/** Nombre propio en interior de frase: 10,5 % contra 23,9 %, razón 0,44. Suele ser el traductor nombrando a un tercero. */
export const PESO_NOMBRE_PROPIO_INTERIOR = 1;

// ─────────────────────────────────────────────────────────────────────────────
// La Cita atribuida — Historia 35.1, AD-1, AD-32
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Cuántos años después de la muerte de su Autor sigue protegida una obra — Historia 35.1.
 *
 * **Lo fija Héctor; ningún agente le da valor.** Con `undefined`, los derechos de un Autor
 * vigentes son solo los del Autor vivo (`vivo: true`), y un Autor fallecido es de dominio
 * público como lo ha sido siempre. Con valor, un Autor fallecido en `añoFallecimiento` tiene
 * derechos vigentes mientras `añoFallecimiento + PLAZO_DE_PROTECCION_AÑOS ≥ AÑO_DE_REFERENCIA`,
 * y una Cita de la clase de siempre suya rompe el build. Lo decide solo `derechosVigentes` de
 * `src/lib/clase.ts`. Con plazo y sin `AÑO_DE_REFERENCIA`, esa función lanza.
 *
 * Es un literal a propósito: el filtro de los Directorios importa este módulo, y un literal no
 * arrastra nada al guion del cliente.
 */
export const PLAZO_DE_PROTECCION_AÑOS: number | undefined = 70;

/**
 * El año contra el que se mide el plazo de protección — Historia 35.1, AD-9, AD-12.
 *
 * **Lo fija Héctor en un diff**; la propuesta del agente es **2026**. Es una constante y nunca
 * la fecha del build: un veredicto de derechos que dependiera del día de construir rompería la
 * reproducibilidad por commit (AD-12) y movería la clase de una Cita sin que nadie lo decidiera.
 * Solo se lee si `PLAZO_DE_PROTECCION_AÑOS` tiene valor.
 */
export const AÑO_DE_REFERENCIA: number | undefined = 2026;

/*
 * La puerta de la atribuida — Historia 35.1b, AD-32.
 *
 * Las cuatro constantes que siguen y `BUZON_DE_PETICIONES` (`src/lib/dominio.ts`) son la puerta:
 * **las fija Héctor; ningún agente les da valor**. Mientras alguna de las cinco esté en
 * `undefined`, la puerta está cerrada: el build rompe ante cada atribuida de `corpus/citas/`
 * nombrando las que faltan, y el alta y `revisar --aprobar` la dejan en `corpus/_revision/`
 * con ese mismo motivo (`tools/lib/atribuidas.ts`). Son literales a propósito: el filtro de los
 * Directorios importa este módulo, y un literal no arrastra nada al guion del cliente.
 */

/**
 * El texto más largo de una atribuida, en puntos de código — Historia 35.1b. Lo fija Héctor.
 * Una más larga no se publica (y, cuando exista, también se juzga la variante, 35.6).
 */
export const MAX_CARACTERES_DE_ATRIBUIDA: number | undefined = 240;

/**
 * Cuántas atribuidas admite, como mucho, una Obra cuyo dueño tiene derechos vigentes —
 * Historia 35.1b. Lo fija Héctor. Se cuenta sobre todo el Corpus más lo que la pasada publica.
 */
export const MAX_ATRIBUIDAS_POR_OBRA: number | undefined = 5;

/**
 * Cuántas atribuidas admite, como mucho, un dueño —el Autor o, sin él, el Personaje— con
 * derechos vigentes — Historia 35.1b. Lo fija Héctor.
 */
export const MAX_ATRIBUIDAS_POR_DUEÑO: number | undefined = 100;

/**
 * Cuántos dominios registrables distintos tienen que atestiguar una atribuida — Historia 35.1b.
 * Lo fija Héctor. Cuenta solo `dominioDeAtestiguacion` (`src/lib/atestiguaciones.ts`): BrainyQuote
 * y el propio dominio no atestiguan, y dos subdominios del mismo dominio cuentan uno.
 */
export const MIN_ATESTIGUACIONES_DE_ATRIBUIDA: number | undefined = 2;

/** Una entrada de la semilla de prueba: el Personaje o Autor y su página de BrainyQuote. */
export interface EntradaDeSemilla {
  /** El slug de un Personaje de `corpus/personajes/` o de un Autor de `corpus/autores/`. */
  slug: string;
  /** La página de BrainyQuote de la que salen sus frases en inglés (`https://www.brainyquote.com/…`). */
  pagina: string;
}

/**
 * La semilla de prueba de la Cita atribuida — Historia 35.10, FR-68 (§5 enmendado).
 *
 * Los únicos Personajes y Autores que admiten `npm run atribuida -- semilla` y `-- proponer`.
 * **La llena Héctor en un diff; ningún agente**: el repositorio la versiona vacía, y vacía las dos
 * órdenes se niegan con 1. No hay búsqueda abierta: la siembra a escala espera a la respuesta de
 * la pregunta 18, y generalizar la semilla es otra decisión de Héctor. Ninguna página la lee.
 */
export const SEMILLA_DE_ATRIBUIDAS: readonly EntradaDeSemilla[] = [
  { slug: 'maya-angelou', pagina: 'https://www.brainyquote.com/authors/maya-angelou-quotes' },
  { slug: 'martin-luther-king-jr', pagina: 'https://www.brainyquote.com/authors/martin-luther-king-jr-quotes' },
  { slug: 'winston-churchill', pagina: 'https://www.brainyquote.com/authors/winston-churchill-quotes' },
  { slug: 'steve-jobs', pagina: 'https://www.brainyquote.com/authors/steve-jobs-quotes' },
  { slug: 'madre-teresa-de-calcuta', pagina: 'https://www.brainyquote.com/authors/mother-teresa-quotes' },
  { slug: 'nelson-mandela', pagina: 'https://www.brainyquote.com/authors/nelson-mandela-quotes' },
  { slug: 'c-s-lewis', pagina: 'https://www.brainyquote.com/authors/c-s-lewis-quotes' },
  { slug: 'ernest-hemingway', pagina: 'https://www.brainyquote.com/authors/ernest-hemingway-quotes' },
  { slug: 'helen-keller', pagina: 'https://www.brainyquote.com/authors/helen-keller-quotes' },
  { slug: 'eleanor-roosevelt', pagina: 'https://www.brainyquote.com/authors/eleanor-roosevelt-quotes' },
  { slug: 'walt-disney', pagina: 'https://www.brainyquote.com/authors/walt-disney-quotes' },
  { slug: 'bruce-lee', pagina: 'https://www.brainyquote.com/authors/bruce-lee-quotes' },
  { slug: 'muhammad-ali', pagina: 'https://www.brainyquote.com/authors/muhammad-ali-quotes' },
  { slug: 'john-lennon', pagina: 'https://www.brainyquote.com/authors/john-lennon-quotes' },
  { slug: 'audrey-hepburn', pagina: 'https://www.brainyquote.com/authors/audrey-hepburn-quotes' },
  { slug: 'viktor-frankl', pagina: 'https://www.brainyquote.com/authors/viktor-e-frankl-quotes' },
  { slug: 'thich-nhat-hanh', pagina: 'https://www.brainyquote.com/authors/thich-nhat-hanh-quotes' },
  { slug: 'carl-sagan', pagina: 'https://www.brainyquote.com/authors/carl-sagan-quotes' },
  { slug: 'stephen-hawking', pagina: 'https://www.brainyquote.com/authors/stephen-hawking-quotes' },
  { slug: 'albert-camus', pagina: 'https://www.brainyquote.com/authors/albert-camus-quotes' },
  { slug: 'carl-gustav-jung', pagina: 'https://www.brainyquote.com/authors/carl-jung-quotes' },
  { slug: 'jean-paul-sartre', pagina: 'https://www.brainyquote.com/authors/jeanpaul-sartre-quotes' },
  { slug: 'simone-de-beauvoir', pagina: 'https://www.brainyquote.com/authors/simone-de-beauvoir-quotes' },
  { slug: 'hannah-arendt', pagina: 'https://www.brainyquote.com/authors/hannah-arendt-quotes' },
  { slug: 'aldous-huxley', pagina: 'https://www.brainyquote.com/authors/aldous-huxley-quotes' },
  { slug: 'kurt-vonnegut', pagina: 'https://www.brainyquote.com/authors/kurt-vonnegut-quotes' },
  { slug: 'ray-bradbury', pagina: 'https://www.brainyquote.com/authors/ray-bradbury-quotes' },
  { slug: 'richard-feynman', pagina: 'https://www.brainyquote.com/authors/richard-p-feynman-quotes' },
  { slug: 'desmond-tutu', pagina: 'https://www.brainyquote.com/authors/desmond-tutu-quotes' },
  { slug: 'jane-goodall', pagina: 'https://www.brainyquote.com/authors/jane-goodall-quotes' },
  { slug: 'peter-drucker', pagina: 'https://www.brainyquote.com/authors/peter-drucker-quotes' },
  { slug: 'stephen-covey', pagina: 'https://www.brainyquote.com/authors/stephen-covey-quotes' },
  { slug: 'zig-ziglar', pagina: 'https://www.brainyquote.com/authors/zig-ziglar-quotes' },
  { slug: 'jim-rohn', pagina: 'https://www.brainyquote.com/authors/jim-rohn-quotes' },
  { slug: 'dalai-lama', pagina: 'https://www.brainyquote.com/authors/dalai-lama-quotes' },
  { slug: 'paulo-coelho', pagina: 'https://www.brainyquote.com/authors/paulo-coelho-quotes' },
  { slug: 'eckhart-tolle', pagina: 'https://www.brainyquote.com/authors/eckhart-tolle-quotes' },
  { slug: 'oprah-winfrey', pagina: 'https://www.brainyquote.com/authors/oprah-winfrey-quotes' },
  { slug: 'brene-brown', pagina: 'https://www.brainyquote.com/authors/brene-brown-quotes' },
  { slug: 'malala-yousafzai', pagina: 'https://www.brainyquote.com/authors/malala-yousafzai-quotes' },
  { slug: 'neil-degrasse-tyson', pagina: 'https://www.brainyquote.com/authors/neil-degrasse-tyson-quotes' },
  { slug: 'john-c-maxwell', pagina: 'https://www.brainyquote.com/authors/john-c-maxwell-quotes' },
  { slug: 'denzel-washington', pagina: 'https://www.brainyquote.com/authors/denzel-washington-quotes' },
  { slug: 'keanu-reeves', pagina: 'https://www.brainyquote.com/authors/keanu-reeves-quotes' },
  { slug: 'morgan-freeman', pagina: 'https://www.brainyquote.com/authors/morgan-freeman-quotes' },
  { slug: 'jim-carrey', pagina: 'https://www.brainyquote.com/authors/jim-carrey-quotes' },
  { slug: 'dolly-parton', pagina: 'https://www.brainyquote.com/authors/dolly-parton-quotes' },
  { slug: 'warren-buffett', pagina: 'https://www.brainyquote.com/authors/warren-buffett-quotes' },
  { slug: 'michelle-obama', pagina: 'https://www.brainyquote.com/authors/michelle-obama-quotes' },
  { slug: 'bob-dylan', pagina: 'https://www.brainyquote.com/authors/bob-dylan-quotes' },
  { slug: 'john-f-kennedy', pagina: 'https://www.brainyquote.com/authors/john-f-kennedy-quotes' },
  { slug: 'ronald-reagan', pagina: 'https://www.brainyquote.com/authors/ronald-reagan-quotes' },
  { slug: 'dwight-d-eisenhower', pagina: 'https://www.brainyquote.com/authors/dwight-d-eisenhower-quotes' },
  { slug: 'harry-s-truman', pagina: 'https://www.brainyquote.com/authors/harry-s-truman-quotes' },
  { slug: 'jimmy-carter', pagina: 'https://www.brainyquote.com/authors/jimmy-carter-quotes' },
  { slug: 'margaret-thatcher', pagina: 'https://www.brainyquote.com/authors/margaret-thatcher-quotes' },
  { slug: 'golda-meir', pagina: 'https://www.brainyquote.com/authors/golda-meir-quotes' },
  { slug: 'rosa-parks', pagina: 'https://www.brainyquote.com/authors/rosa-parks-quotes' },
  { slug: 'malcolm-x', pagina: 'https://www.brainyquote.com/authors/malcolm-x-quotes' },
  { slug: 'ruth-bader-ginsburg', pagina: 'https://www.brainyquote.com/authors/ruth-bader-ginsburg-quotes' },
  { slug: 'juan-pablo-ii', pagina: 'https://www.brainyquote.com/authors/pope-john-paul-ii-quotes' },
  { slug: 'papa-francisco', pagina: 'https://www.brainyquote.com/authors/pope-francis-quotes' },
  { slug: 'albert-schweitzer', pagina: 'https://www.brainyquote.com/authors/albert-schweitzer-quotes' },
  { slug: 'bertrand-russell', pagina: 'https://www.brainyquote.com/authors/bertrand-russell-quotes' },
  { slug: 'erich-fromm', pagina: 'https://www.brainyquote.com/authors/erich-fromm-quotes' },
  { slug: 'abraham-maslow', pagina: 'https://www.brainyquote.com/authors/abraham-maslow-quotes' },
  { slug: 'joseph-campbell', pagina: 'https://www.brainyquote.com/authors/joseph-campbell-quotes' },
  { slug: 'alan-watts', pagina: 'https://www.brainyquote.com/authors/alan-watts-quotes' },
  { slug: 'jiddu-krishnamurti', pagina: 'https://www.brainyquote.com/authors/jiddu-krishnamurti-quotes' },
  { slug: 'ayn-rand', pagina: 'https://www.brainyquote.com/authors/ayn-rand-quotes' },
  { slug: 'milton-friedman', pagina: 'https://www.brainyquote.com/authors/milton-friedman-quotes' },
  { slug: 'j-r-r-tolkien', pagina: 'https://www.brainyquote.com/authors/j-r-r-tolkien-quotes' },
  { slug: 'john-steinbeck', pagina: 'https://www.brainyquote.com/authors/john-steinbeck-quotes' },
  { slug: 'william-faulkner', pagina: 'https://www.brainyquote.com/authors/william-faulkner-quotes' },
  { slug: 'isaac-asimov', pagina: 'https://www.brainyquote.com/authors/isaac-asimov-quotes' },
  { slug: 'arthur-c-clarke', pagina: 'https://www.brainyquote.com/authors/arthur-c-clarke-quotes' },
  { slug: 'douglas-adams', pagina: 'https://www.brainyquote.com/authors/douglas-adams-quotes' },
  { slug: 'terry-pratchett', pagina: 'https://www.brainyquote.com/authors/terry-pratchett-quotes' },
  { slug: 'toni-morrison', pagina: 'https://www.brainyquote.com/authors/toni-morrison-quotes' },
  { slug: 'james-baldwin', pagina: 'https://www.brainyquote.com/authors/james-baldwin-quotes' },
  { slug: 'charles-bukowski', pagina: 'https://www.brainyquote.com/authors/charles-bukowski-quotes' },
  { slug: 'agatha-christie', pagina: 'https://www.brainyquote.com/authors/agatha-christie-quotes' },
  { slug: 'anais-nin', pagina: 'https://www.brainyquote.com/authors/anais-nin-quotes' },
  { slug: 'charlie-chaplin', pagina: 'https://www.brainyquote.com/authors/charlie-chaplin-quotes' },
  { slug: 'fred-rogers', pagina: 'https://www.brainyquote.com/authors/fred-rogers-quotes' },
  { slug: 'robin-williams', pagina: 'https://www.brainyquote.com/authors/robin-williams-quotes' },
  { slug: 'charles-m-schulz', pagina: 'https://www.brainyquote.com/authors/charles-m-schulz-quotes' },
  { slug: 'pablo-picasso', pagina: 'https://www.brainyquote.com/authors/pablo-picasso-quotes' },
  { slug: 'salvador-dali', pagina: 'https://www.brainyquote.com/authors/salvador-dali-quotes' },
  { slug: 'jorge-luis-borges', pagina: 'https://www.brainyquote.com/authors/jorge-luis-borges-quotes' },
  { slug: 'gabriel-garcia-marquez', pagina: 'https://www.brainyquote.com/authors/gabriel-garcia-marquez-quotes' },
  { slug: 'octavio-paz', pagina: 'https://www.brainyquote.com/authors/octavio-paz-quotes' },
  { slug: 'pablo-neruda', pagina: 'https://www.brainyquote.com/authors/pablo-neruda-quotes' },
  { slug: 'eduardo-galeano', pagina: 'https://www.brainyquote.com/authors/eduardo-galeano-quotes' },
  { slug: 'john-wooden', pagina: 'https://www.brainyquote.com/authors/john-wooden-quotes' },
  { slug: 'vince-lombardi', pagina: 'https://www.brainyquote.com/authors/vince-lombardi-quotes' },
  { slug: 'barack-obama', pagina: 'https://www.brainyquote.com/authors/barack-obama-quotes' },
  { slug: 'bill-gates', pagina: 'https://www.brainyquote.com/authors/bill-gates-quotes' },
  { slug: 'stephen-king', pagina: 'https://www.brainyquote.com/authors/stephen-king-quotes' },
  { slug: 'isabel-allende', pagina: 'https://www.brainyquote.com/authors/isabel-allende-quotes' },
  { slug: 'robert-frost', pagina: 'https://www.brainyquote.com/authors/robert-frost-quotes' },
  { slug: 'erma-bombeck', pagina: 'https://www.brainyquote.com/authors/erma-bombeck-quotes' },
  { slug: 'leo-buscaglia', pagina: 'https://www.brainyquote.com/authors/leo-buscaglia-quotes' },
  { slug: 'wayne-dyer', pagina: 'https://www.brainyquote.com/authors/wayne-dyer-quotes' },
  { slug: 'norman-vincent-peale', pagina: 'https://www.brainyquote.com/authors/norman-vincent-peale-quotes' },
  { slug: 'napoleon-hill', pagina: 'https://www.brainyquote.com/authors/napoleon-hill-quotes' },
  { slug: 'billy-graham', pagina: 'https://www.brainyquote.com/authors/billy-graham-quotes' },
  { slug: 'indira-gandhi', pagina: 'https://www.brainyquote.com/authors/indira-gandhi-quotes' },
  { slug: 'kofi-annan', pagina: 'https://www.brainyquote.com/authors/kofi-annan-quotes' },
  { slug: 'elie-wiesel', pagina: 'https://www.brainyquote.com/authors/elie-wiesel-quotes' },
  { slug: 'thomas-merton', pagina: 'https://www.brainyquote.com/authors/thomas-merton-quotes' },
  { slug: 'marshall-mcluhan', pagina: 'https://www.brainyquote.com/authors/marshall-mcluhan-quotes' },
  { slug: 'buckminster-fuller', pagina: 'https://www.brainyquote.com/authors/r-buckminster-fuller-quotes' },
  { slug: 'margaret-mead', pagina: 'https://www.brainyquote.com/authors/margaret-mead-quotes' },
  { slug: 'rachel-carson', pagina: 'https://www.brainyquote.com/authors/rachel-carson-quotes' },
  { slug: 'lucille-ball', pagina: 'https://www.brainyquote.com/authors/lucille-ball-quotes' },
  { slug: 'bob-marley', pagina: 'https://www.brainyquote.com/authors/bob-marley-quotes' },
  { slug: 'johnny-cash', pagina: 'https://www.brainyquote.com/authors/johnny-cash-quotes' },
  { slug: 'frank-sinatra', pagina: 'https://www.brainyquote.com/authors/frank-sinatra-quotes' },
  { slug: 'andy-warhol', pagina: 'https://www.brainyquote.com/authors/andy-warhol-quotes' },
  { slug: 'georgia-o-keeffe', pagina: 'https://www.brainyquote.com/authors/georgia-okeeffe-quotes' },
  { slug: 'frank-lloyd-wright', pagina: 'https://www.brainyquote.com/authors/frank-lloyd-wright-quotes' },
  { slug: 'arthur-ashe', pagina: 'https://www.brainyquote.com/authors/arthur-ashe-quotes' },
  { slug: 'jackie-robinson', pagina: 'https://www.brainyquote.com/authors/jackie-robinson-quotes' },
  { slug: 'kobe-bryant', pagina: 'https://www.brainyquote.com/authors/kobe-bryant-quotes' },
  { slug: 'ken-robinson', pagina: 'https://www.brainyquote.com/authors/ken-robinson-quotes' },
  { slug: 'randy-pausch', pagina: 'https://www.brainyquote.com/authors/randy-pausch-quotes' },
  { slug: 'harper-lee', pagina: 'https://www.brainyquote.com/authors/harper-lee-quotes' },
  { slug: 'e-b-white', pagina: 'https://www.brainyquote.com/authors/e-b-white-quotes' },
  { slug: 'ursula-k-le-guin', pagina: 'https://www.brainyquote.com/authors/ursula-k-le-guin-quotes' },
  { slug: 'john-lewis', pagina: 'https://www.brainyquote.com/authors/john-lewis-quotes' },
  { slug: 'karl-popper', pagina: 'https://www.brainyquote.com/authors/karl-popper-quotes' },
  { slug: 'michael-jordan', pagina: 'https://www.brainyquote.com/authors/michael-jordan-quotes' },
  { slug: 'gabriela-mistral', pagina: 'https://www.brainyquote.com/authors/gabriela-mistral-quotes' },
  { slug: 'julio-cortazar', pagina: 'https://www.brainyquote.com/authors/julio-cortazar-quotes' },
  { slug: 'mario-benedetti', pagina: 'https://www.brainyquote.com/authors/mario-benedetti-quotes' },
  { slug: 'ernesto-sabato', pagina: 'https://www.brainyquote.com/authors/ernesto-sabato-quotes' },
  { slug: 'mario-vargas-llosa', pagina: 'https://www.brainyquote.com/authors/mario-vargas-llosa-quotes' },
  { slug: 'carlos-fuentes', pagina: 'https://www.brainyquote.com/authors/carlos-fuentes-quotes' },
  { slug: 'camilo-jose-cela', pagina: 'https://www.brainyquote.com/authors/camilo-jose-cela-quotes' },
  { slug: 'che-guevara', pagina: 'https://www.brainyquote.com/authors/che-guevara-quotes' },
  { slug: 'hermann-hesse', pagina: 'https://www.brainyquote.com/authors/hermann-hesse-quotes' },
  { slug: 'erich-maria-remarque', pagina: 'https://www.brainyquote.com/authors/erich-maria-remarque-quotes' },
  { slug: 'umberto-eco', pagina: 'https://www.brainyquote.com/authors/umberto-eco-quotes' },
  { slug: 'italo-calvino', pagina: 'https://www.brainyquote.com/authors/italo-calvino-quotes' },
  { slug: 'jacques-cousteau', pagina: 'https://www.brainyquote.com/authors/jacques-yves-cousteau-quotes' },
  { slug: 'coco-chanel', pagina: 'https://www.brainyquote.com/authors/coco-chanel-quotes' },
  { slug: 'marguerite-yourcenar', pagina: 'https://www.brainyquote.com/authors/marguerite-yourcenar-quotes' },
  { slug: 'paulo-freire', pagina: 'https://www.brainyquote.com/authors/paulo-freire-quotes' },
  { slug: 'benedicto-xvi', pagina: 'https://www.brainyquote.com/authors/pope-benedict-xvi-quotes' },
  { slug: 'earl-nightingale', pagina: 'https://www.brainyquote.com/authors/earl-nightingale-quotes' },
  { slug: 'og-mandino', pagina: 'https://www.brainyquote.com/authors/og-mandino-quotes' },
  { slug: 'brian-tracy', pagina: 'https://www.brainyquote.com/authors/brian-tracy-quotes' },
  { slug: 'simon-sinek', pagina: 'https://www.brainyquote.com/authors/simon-sinek-quotes' },
  { slug: 'deepak-chopra', pagina: 'https://www.brainyquote.com/authors/deepak-chopra-quotes' },
  { slug: 'elisabeth-kubler-ross', pagina: 'https://www.brainyquote.com/authors/elisabeth-kubler-ross-quotes' },
  { slug: 'ram-dass', pagina: 'https://www.brainyquote.com/authors/ram-dass-quotes' },
  { slug: 'henri-nouwen', pagina: 'https://www.brainyquote.com/authors/henri-nouwen-quotes' },
  { slug: 'carl-rogers', pagina: 'https://www.brainyquote.com/authors/carl-rogers-quotes' },
  { slug: 'm-scott-peck', pagina: 'https://www.brainyquote.com/authors/m-scott-peck-quotes' },
  { slug: 'louise-hay', pagina: 'https://www.brainyquote.com/authors/louise-hay-quotes' },
  { slug: 'jonas-salk', pagina: 'https://www.brainyquote.com/authors/jonas-salk-quotes' },
  { slug: 'linus-pauling', pagina: 'https://www.brainyquote.com/authors/linus-pauling-quotes' },
  { slug: 'j-robert-oppenheimer', pagina: 'https://www.brainyquote.com/authors/j-robert-oppenheimer-quotes' },
  { slug: 'e-o-wilson', pagina: 'https://www.brainyquote.com/authors/e-o-wilson-quotes' },
  { slug: 'david-attenborough', pagina: 'https://www.brainyquote.com/authors/david-attenborough-quotes' },
  { slug: 'joan-didion', pagina: 'https://www.brainyquote.com/authors/joan-didion-quotes' },
  { slug: 'philip-roth', pagina: 'https://www.brainyquote.com/authors/philip-roth-quotes' },
  { slug: 'arthur-miller', pagina: 'https://www.brainyquote.com/authors/arthur-miller-quotes' },
  { slug: 'tennessee-williams', pagina: 'https://www.brainyquote.com/authors/tennessee-williams-quotes' },
  { slug: 'roald-dahl', pagina: 'https://www.brainyquote.com/authors/roald-dahl-quotes' },
  { slug: 'maurice-sendak', pagina: 'https://www.brainyquote.com/authors/maurice-sendak-quotes' },
  { slug: 'madeleine-l-engle', pagina: 'https://www.brainyquote.com/authors/madeleine-lengle-quotes' },
  { slug: 'graham-greene', pagina: 'https://www.brainyquote.com/authors/graham-greene-quotes' },
  { slug: 't-s-eliot', pagina: 'https://www.brainyquote.com/authors/t-s-eliot-quotes' },
  { slug: 'robert-f-kennedy', pagina: 'https://www.brainyquote.com/authors/robert-kennedy-quotes' },
  { slug: 'coretta-scott-king', pagina: 'https://www.brainyquote.com/authors/coretta-scott-king-quotes' },
  { slug: 'cesar-chavez', pagina: 'https://www.brainyquote.com/authors/cesar-chavez-quotes' },
  { slug: 'katharine-hepburn', pagina: 'https://www.brainyquote.com/authors/katharine-hepburn-quotes' },
  { slug: 'groucho-marx', pagina: 'https://www.brainyquote.com/authors/groucho-marx-quotes' },
  { slug: 'jim-henson', pagina: 'https://www.brainyquote.com/authors/jim-henson-quotes' },
  { slug: 'orson-welles', pagina: 'https://www.brainyquote.com/authors/orson-welles-quotes' },
  { slug: 'yogi-berra', pagina: 'https://www.brainyquote.com/authors/yogi-berra-quotes' },
  { slug: 'wilma-rudolph', pagina: 'https://www.brainyquote.com/authors/wilma-rudolph-quotes' },
  { slug: 'facundo-cabral', pagina: 'https://www.brainyquote.com/authors/facundo-cabral-quotes' },
  { slug: 'quino', pagina: 'https://www.brainyquote.com/authors/quino-quotes' },
  { slug: 'juan-rulfo', pagina: 'https://www.brainyquote.com/authors/juan-rulfo-quotes' },
  { slug: 'alejo-carpentier', pagina: 'https://www.brainyquote.com/authors/alejo-carpentier-quotes' },
  { slug: 'miguel-delibes', pagina: 'https://www.brainyquote.com/authors/miguel-delibes-quotes' },
  { slug: 'maria-zambrano', pagina: 'https://www.brainyquote.com/authors/maria-zambrano-quotes' },
  { slug: 'gregorio-maranon', pagina: 'https://www.brainyquote.com/authors/gregorio-maranon-quotes' },
  { slug: 'carlos-ruiz-zafon', pagina: 'https://www.brainyquote.com/authors/carlos-ruiz-zafon-quotes' },
  { slug: 'jose-saramago', pagina: 'https://www.brainyquote.com/authors/jose-saramago-quotes' },
  { slug: 'jorge-amado', pagina: 'https://www.brainyquote.com/authors/jorge-amado-quotes' },
  { slug: 'clarice-lispector', pagina: 'https://www.brainyquote.com/authors/clarice-lispector-quotes' },
  { slug: 'primo-levi', pagina: 'https://www.brainyquote.com/authors/primo-levi-quotes' },
  { slug: 'federico-fellini', pagina: 'https://www.brainyquote.com/authors/federico-fellini-quotes' },
  { slug: 'andre-malraux', pagina: 'https://www.brainyquote.com/authors/andre-malraux-quotes' },
  { slug: 'emil-cioran', pagina: 'https://www.brainyquote.com/authors/emile-m-cioran-quotes' },
  { slug: 'haruki-murakami', pagina: 'https://www.brainyquote.com/authors/haruki-murakami-quotes' },
  { slug: 'dr-seuss', pagina: 'https://www.brainyquote.com/authors/dr-seuss-quotes' },
  { slug: 'tony-robbins', pagina: 'https://www.brainyquote.com/authors/tony-robbins-quotes' },
  { slug: 'les-brown', pagina: 'https://www.brainyquote.com/authors/les-brown-quotes' },
  { slug: 'marilyn-monroe', pagina: 'https://www.brainyquote.com/authors/marilyn-monroe-quotes' },
  { slug: 'sylvia-plath', pagina: 'https://www.brainyquote.com/authors/sylvia-plath-quotes' },
  { slug: 'osho', pagina: 'https://www.brainyquote.com/authors/osho-quotes' },
  { slug: 'wangari-maathai', pagina: 'https://www.brainyquote.com/authors/wangari-maathai-quotes' },
  { slug: 'thomas-sowell', pagina: 'https://www.brainyquote.com/authors/thomas-sowell-quotes' },
  { slug: 'noam-chomsky', pagina: 'https://www.brainyquote.com/authors/noam-chomsky-quotes' },
  { slug: 'lou-holtz', pagina: 'https://www.brainyquote.com/authors/lou-holtz-quotes' },
  { slug: 'pele', pagina: 'https://www.brainyquote.com/authors/pele-quotes' },
  { slug: 'ralph-ellison', pagina: 'https://www.brainyquote.com/authors/ralph-ellison-quotes' },
  { slug: 'langston-hughes', pagina: 'https://www.brainyquote.com/authors/langston-hughes-quotes' },
  { slug: 'e-e-cummings', pagina: 'https://www.brainyquote.com/authors/e-e-cummings-quotes' },
  { slug: 'w-h-auden', pagina: 'https://www.brainyquote.com/authors/w-h-auden-quotes' },
  { slug: 'juan-xxiii', pagina: 'https://www.brainyquote.com/authors/pope-john-xxiii-quotes' },
  { slug: 'leonard-cohen', pagina: 'https://www.brainyquote.com/authors/leonard-cohen-quotes' },
  { slug: 'jimi-hendrix', pagina: 'https://www.brainyquote.com/authors/jimi-hendrix-quotes' },
  { slug: 'bruce-springsteen', pagina: 'https://www.brainyquote.com/authors/bruce-springsteen-quotes' },
  { slug: 'gunter-grass', pagina: 'https://www.brainyquote.com/authors/gunter-grass-quotes' },
  { slug: 'rick-warren', pagina: 'https://www.brainyquote.com/authors/rick-warren-quotes' },
  { slug: 'max-lucado', pagina: 'https://www.brainyquote.com/authors/max-lucado-quotes' },
  { slug: 'charles-r-swindoll', pagina: 'https://www.brainyquote.com/authors/charles-r-swindoll-quotes' },
  { slug: 'a-w-tozer', pagina: 'https://www.brainyquote.com/authors/a-w-tozer-quotes' },
  { slug: 'corrie-ten-boom', pagina: 'https://www.brainyquote.com/authors/corrie-ten-boom-quotes' },
  { slug: 'yuval-noah-harari', pagina: 'https://www.brainyquote.com/authors/yuval-noah-harari-quotes' },
  { slug: 'malcolm-gladwell', pagina: 'https://www.brainyquote.com/authors/malcolm-gladwell-quotes' },
  { slug: 'seth-godin', pagina: 'https://www.brainyquote.com/authors/seth-godin-quotes' },
  { slug: 'ken-blanchard', pagina: 'https://www.brainyquote.com/authors/ken-blanchard-quotes' },
  { slug: 'wayne-gretzky', pagina: 'https://www.brainyquote.com/authors/wayne-gretzky-quotes' },
  { slug: 'arnold-schwarzenegger', pagina: 'https://www.brainyquote.com/authors/arnold-schwarzenegger-quotes' },
  { slug: 'jeff-bezos', pagina: 'https://www.brainyquote.com/authors/jeff-bezos-quotes' },
  { slug: 'richard-branson', pagina: 'https://www.brainyquote.com/authors/richard-branson-quotes' },
  { slug: 'sandra-day-o-connor', pagina: 'https://www.brainyquote.com/authors/sandra-day-oconnor-quotes' },
  { slug: 'thurgood-marshall', pagina: 'https://www.brainyquote.com/authors/thurgood-marshall-quotes' },
  { slug: 'colin-powell', pagina: 'https://www.brainyquote.com/authors/colin-powell-quotes' },
  { slug: 'sam-walton', pagina: 'https://www.brainyquote.com/authors/sam-walton-quotes' },
  { slug: 'ray-kroc', pagina: 'https://www.brainyquote.com/authors/ray-kroc-quotes' },
  { slug: 'george-carlin', pagina: 'https://www.brainyquote.com/authors/george-carlin-quotes' },
  { slug: 'ernest-holmes', pagina: 'https://www.brainyquote.com/authors/ernest-holmes-quotes' },
  { slug: 'juan-ramon-jimenez', pagina: 'https://www.brainyquote.com/authors/juan-ramon-jimenez-quotes' },
  { slug: 'rafael-alberti', pagina: 'https://www.brainyquote.com/authors/rafael-alberti-quotes' },
  { slug: 'vicente-aleixandre', pagina: 'https://www.brainyquote.com/authors/vicente-aleixandre-quotes' },
  { slug: 'rosario-castellanos', pagina: 'https://www.brainyquote.com/authors/rosario-castellanos-quotes' },
  { slug: 'jaime-sabines', pagina: 'https://www.brainyquote.com/authors/jaime-sabines-quotes' },
  { slug: 'nicanor-parra', pagina: 'https://www.brainyquote.com/authors/nicanor-parra-quotes' },
  { slug: 'ernesto-cardenal', pagina: 'https://www.brainyquote.com/authors/ernesto-cardenal-quotes' },
  { slug: 'elena-poniatowska', pagina: 'https://www.brainyquote.com/authors/elena-poniatowska-quotes' },
  { slug: 'laura-esquivel', pagina: 'https://www.brainyquote.com/authors/laura-esquivel-quotes' },
  { slug: 'arturo-perez-reverte', pagina: 'https://www.brainyquote.com/authors/arturo-perez-reverte-quotes' },
  { slug: 'javier-marias', pagina: 'https://www.brainyquote.com/authors/javier-marias-quotes' },
  { slug: 'severo-ochoa', pagina: 'https://www.brainyquote.com/authors/severo-ochoa-quotes' },
  { slug: 'elon-musk', pagina: 'https://www.brainyquote.com/authors/elon-musk-quotes' },
  { slug: 'henry-kissinger', pagina: 'https://www.brainyquote.com/authors/henry-kissinger-quotes' },
  { slug: 'margaret-atwood', pagina: 'https://www.brainyquote.com/authors/margaret-atwood-quotes' },
  { slug: 'j-k-rowling', pagina: 'https://www.brainyquote.com/authors/j-k-rowling-quotes' },
  { slug: 'charles-de-gaulle', pagina: 'https://www.brainyquote.com/authors/charles-de-gaulle-quotes' },
  { slug: 'jawaharlal-nehru', pagina: 'https://www.brainyquote.com/authors/jawaharlal-nehru-quotes' },
  { slug: 'lyndon-b-johnson', pagina: 'https://www.brainyquote.com/authors/lyndon-b-johnson-quotes' },
  { slug: 'bill-clinton', pagina: 'https://www.brainyquote.com/authors/bill-clinton-quotes' },
  { slug: 'angela-merkel', pagina: 'https://www.brainyquote.com/authors/angela-merkel-quotes' },
  { slug: 'pablo-vi', pagina: 'https://www.brainyquote.com/authors/pope-paul-vi-quotes' },
  { slug: 'b-f-skinner', pagina: 'https://www.brainyquote.com/authors/b-f-skinner-quotes' },
  { slug: 'daniel-kahneman', pagina: 'https://www.brainyquote.com/authors/daniel-kahneman-quotes' },
  { slug: 'steven-pinker', pagina: 'https://www.brainyquote.com/authors/steven-pinker-quotes' },
  { slug: 'richard-dawkins', pagina: 'https://www.brainyquote.com/authors/richard-dawkins-quotes' },
  { slug: 'oliver-sacks', pagina: 'https://www.brainyquote.com/authors/oliver-sacks-quotes' },
  { slug: 'werner-heisenberg', pagina: 'https://www.brainyquote.com/authors/werner-heisenberg-quotes' },
  { slug: 'grace-hopper', pagina: 'https://www.brainyquote.com/authors/grace-hopper-quotes' },
  { slug: 'tim-berners-lee', pagina: 'https://www.brainyquote.com/authors/tim-berners-lee-quotes' },
  { slug: 'milan-kundera', pagina: 'https://www.brainyquote.com/authors/milan-kundera-quotes' },
  { slug: 'vladimir-nabokov', pagina: 'https://www.brainyquote.com/authors/vladimir-nabokov-quotes' },
  { slug: 'saul-bellow', pagina: 'https://www.brainyquote.com/authors/saul-bellow-quotes' },
  { slug: 'john-updike', pagina: 'https://www.brainyquote.com/authors/john-updike-quotes' },
  { slug: 'jack-kerouac', pagina: 'https://www.brainyquote.com/authors/jack-kerouac-quotes' },
  { slug: 'j-d-salinger', pagina: 'https://www.brainyquote.com/authors/j-d-salinger-quotes' },
  { slug: 'truman-capote', pagina: 'https://www.brainyquote.com/authors/truman-capote-quotes' },
  { slug: 'gore-vidal', pagina: 'https://www.brainyquote.com/authors/gore-vidal-quotes' },
  { slug: 'doris-lessing', pagina: 'https://www.brainyquote.com/authors/doris-lessing-quotes' },
  { slug: 'iris-murdoch', pagina: 'https://www.brainyquote.com/authors/iris-murdoch-quotes' },
  { slug: 'pearl-s-buck', pagina: 'https://www.brainyquote.com/authors/pearl-s-buck-quotes' },
  { slug: 'akira-kurosawa', pagina: 'https://www.brainyquote.com/authors/akira-kurosawa-quotes' },
  { slug: 'alfred-hitchcock', pagina: 'https://www.brainyquote.com/authors/alfred-hitchcock-quotes' },
  { slug: 'stanley-kubrick', pagina: 'https://www.brainyquote.com/authors/stanley-kubrick-quotes' },
  { slug: 'w-e-b-du-bois', pagina: 'https://www.brainyquote.com/authors/w-e-b-du-bois-quotes' },
  { slug: 'zora-neale-hurston', pagina: 'https://www.brainyquote.com/authors/zora-neale-hurston-quotes' },
  { slug: 'billie-jean-king', pagina: 'https://www.brainyquote.com/authors/billie-jean-king-quotes' },
  { slug: 'charlie-munger', pagina: 'https://www.brainyquote.com/authors/charlie-munger-quotes' },
  { slug: 'w-edwards-deming', pagina: 'https://www.brainyquote.com/authors/w-edwards-deming-quotes' },
  { slug: 'friedrich-hayek', pagina: 'https://www.brainyquote.com/authors/friedrich-august-von-hayek-quotes' },
  { slug: 'john-kenneth-galbraith', pagina: 'https://www.brainyquote.com/authors/john-kenneth-galbraith-quotes' },
  { slug: 'mitch-albom', pagina: 'https://www.brainyquote.com/authors/mitch-albom-quotes' },
  { slug: 'marianne-williamson', pagina: 'https://www.brainyquote.com/authors/marianne-williamson-quotes' },
  { slug: 'rafael-nadal', pagina: 'https://www.brainyquote.com/authors/rafael-nadal-quotes' },
  { slug: 'jose-mujica', pagina: 'https://www.brainyquote.com/authors/jose-mujica-quotes' },
  { slug: 'oscar-romero', pagina: 'https://www.brainyquote.com/authors/oscar-romero-quotes' },
  { slug: 'alejandra-pizarnik', pagina: 'https://www.brainyquote.com/authors/alejandra-pizarnik-quotes' },
  { slug: 'jose-luis-sampedro', pagina: 'https://www.brainyquote.com/authors/jose-luis-sampedro-quotes' },
  { slug: 'fernando-savater', pagina: 'https://www.brainyquote.com/authors/fernando-savater-quotes' },
  { slug: 'gloria-fuertes', pagina: 'https://www.brainyquote.com/authors/gloria-fuertes-quotes' },
  { slug: 'ramon-gomez-de-la-serna', pagina: 'https://www.brainyquote.com/authors/ramon-gomez-de-la-serna-quotes' },
  { slug: 'adolfo-bioy-casares', pagina: 'https://www.brainyquote.com/authors/adolfo-bioy-casares-quotes' },
  { slug: 'ana-maria-matute', pagina: 'https://www.brainyquote.com/authors/ana-maria-matute-quotes' },
  { slug: 'jorge-bucay', pagina: 'https://www.brainyquote.com/authors/jorge-bucay-quotes' },
  { slug: 'neil-armstrong', pagina: 'https://www.brainyquote.com/authors/neil-armstrong-quotes' },
  { slug: 'john-glenn', pagina: 'https://www.brainyquote.com/authors/john-glenn-quotes' },
  { slug: 'sally-ride', pagina: 'https://www.brainyquote.com/authors/sally-ride-quotes' },
  { slug: 'freeman-dyson', pagina: 'https://www.brainyquote.com/authors/freeman-dyson-quotes' },
  { slug: 'stephen-jay-gould', pagina: 'https://www.brainyquote.com/authors/stephen-jay-gould-quotes' },
  { slug: 'jacob-bronowski', pagina: 'https://www.brainyquote.com/authors/jacob-bronowski-quotes' },
  { slug: 'michio-kaku', pagina: 'https://www.brainyquote.com/authors/michio-kaku-quotes' },
  { slug: 'mihaly-csikszentmihalyi', pagina: 'https://www.brainyquote.com/authors/mihaly-csikszentmihalyi-quotes' },
  { slug: 'rollo-may', pagina: 'https://www.brainyquote.com/authors/rollo-may-quotes' },
  { slug: 'erik-erikson', pagina: 'https://www.brainyquote.com/authors/erik-erikson-quotes' },
  { slug: 'albert-ellis', pagina: 'https://www.brainyquote.com/authors/albert-ellis-quotes' },
  { slug: 'martin-seligman', pagina: 'https://www.brainyquote.com/authors/martin-seligman-quotes' },
  { slug: 'carol-dweck', pagina: 'https://www.brainyquote.com/authors/carol-s-dweck-quotes' },
  { slug: 'paul-tillich', pagina: 'https://www.brainyquote.com/authors/paul-tillich-quotes' },
  { slug: 'reinhold-niebuhr', pagina: 'https://www.brainyquote.com/authors/reinhold-niebuhr-quotes' },
  { slug: 'fulton-j-sheen', pagina: 'https://www.brainyquote.com/authors/fulton-j-sheen-quotes' },
  { slug: 'pema-chodron', pagina: 'https://www.brainyquote.com/authors/pema-chodron-quotes' },
  { slug: 'jack-kornfield', pagina: 'https://www.brainyquote.com/authors/jack-kornfield-quotes' },
  { slug: 'sri-chinmoy', pagina: 'https://www.brainyquote.com/authors/sri-chinmoy-quotes' },
  { slug: 'a-p-j-abdul-kalam', pagina: 'https://www.brainyquote.com/authors/a-p-j-abdul-kalam-quotes' },
  { slug: 'martin-buber', pagina: 'https://www.brainyquote.com/authors/martin-buber-quotes' },
  { slug: 'karl-jaspers', pagina: 'https://www.brainyquote.com/authors/karl-jaspers-quotes' },
  { slug: 'shunryu-suzuki', pagina: 'https://www.brainyquote.com/authors/shunryu-suzuki-quotes' },
  { slug: 'daisaku-ikeda', pagina: 'https://www.brainyquote.com/authors/daisaku-ikeda-quotes' },
  { slug: 'christopher-hitchens', pagina: 'https://www.brainyquote.com/authors/christopher-hitchens-quotes' },
  { slug: 'mary-oliver', pagina: 'https://www.brainyquote.com/authors/mary-oliver-quotes' },
  { slug: 'jean-cocteau', pagina: 'https://www.brainyquote.com/authors/jean-cocteau-quotes' },
  { slug: 'michel-foucault', pagina: 'https://www.brainyquote.com/authors/michel-foucault-quotes' },
  { slug: 'roland-barthes', pagina: 'https://www.brainyquote.com/authors/roland-barthes-quotes' },
  { slug: 'claude-levi-strauss', pagina: 'https://www.brainyquote.com/authors/claude-levi-strauss-quotes' },
  { slug: 'jacques-prevert', pagina: 'https://www.brainyquote.com/authors/jacques-prevert-quotes' },
  { slug: 'francoise-sagan', pagina: 'https://www.brainyquote.com/authors/francoise-sagan-quotes' },
  { slug: 'abbe-pierre', pagina: 'https://www.brainyquote.com/authors/abbe-pierre-quotes' },
  { slug: 'rita-levi-montalcini', pagina: 'https://www.brainyquote.com/authors/rita-levi-montalcini-quotes' },
  { slug: 'pier-paolo-pasolini', pagina: 'https://www.brainyquote.com/authors/pier-paolo-pasolini-quotes' },
  { slug: 'oriana-fallaci', pagina: 'https://www.brainyquote.com/authors/oriana-fallaci-quotes' },
  { slug: 'heinrich-boll', pagina: 'https://www.brainyquote.com/authors/heinrich-boll-quotes' },
  { slug: 'friedrich-durrenmatt', pagina: 'https://www.brainyquote.com/authors/friedrich-durrenmatt-quotes' },
  { slug: 'konrad-adenauer', pagina: 'https://www.brainyquote.com/authors/konrad-adenauer-quotes' },
  { slug: 'willy-brandt', pagina: 'https://www.brainyquote.com/authors/willy-brandt-quotes' },
  { slug: 'carlos-drummond-de-andrade', pagina: 'https://www.brainyquote.com/authors/carlos-drummond-de-andrade-quotes' },
  { slug: 'vinicius-de-moraes', pagina: 'https://www.brainyquote.com/authors/vinicius-de-moraes-quotes' },
  { slug: 'ayrton-senna', pagina: 'https://www.brainyquote.com/authors/ayrton-senna-quotes' },
  { slug: 'oscar-niemeyer', pagina: 'https://www.brainyquote.com/authors/oscar-niemeyer-quotes' },
  { slug: 'soichiro-honda', pagina: 'https://www.brainyquote.com/authors/soichiro-honda-quotes' },
  { slug: 'akio-morita', pagina: 'https://www.brainyquote.com/authors/akio-morita-quotes' },
  { slug: 'mercedes-sosa', pagina: 'https://www.brainyquote.com/authors/mercedes-sosa-quotes' },
  { slug: 'atahualpa-yupanqui', pagina: 'https://www.brainyquote.com/authors/atahualpa-yupanqui-quotes' },
  { slug: 'roberto-bolano', pagina: 'https://www.brainyquote.com/authors/roberto-bolano-quotes' },
  { slug: 'alfonso-reyes', pagina: 'https://www.brainyquote.com/authors/alfonso-reyes-quotes' },
  { slug: 'leon-felipe', pagina: 'https://www.brainyquote.com/authors/leon-felipe-quotes' },
  { slug: 'elvis-presley', pagina: 'https://www.brainyquote.com/authors/elvis-presley-quotes' },
  { slug: 'louis-armstrong', pagina: 'https://www.brainyquote.com/authors/louis-armstrong-quotes' },
  { slug: 'ray-charles', pagina: 'https://www.brainyquote.com/authors/ray-charles-quotes' },
  { slug: 'quincy-jones', pagina: 'https://www.brainyquote.com/authors/quincy-jones-quotes' },
  { slug: 'b-b-king', pagina: 'https://www.brainyquote.com/authors/b-b-king-quotes' },
  { slug: 'willie-nelson', pagina: 'https://www.brainyquote.com/authors/willie-nelson-quotes' },
  { slug: 'paul-mccartney', pagina: 'https://www.brainyquote.com/authors/paul-mccartney-quotes' },
  { slug: 'george-harrison', pagina: 'https://www.brainyquote.com/authors/george-harrison-quotes' },
  { slug: 'jim-morrison', pagina: 'https://www.brainyquote.com/authors/jim-morrison-quotes' },
  { slug: 'nina-simone', pagina: 'https://www.brainyquote.com/authors/nina-simone-quotes' },
  { slug: 'aretha-franklin', pagina: 'https://www.brainyquote.com/authors/aretha-franklin-quotes' },
  { slug: 'ella-fitzgerald', pagina: 'https://www.brainyquote.com/authors/ella-fitzgerald-quotes' },
  { slug: 'joni-mitchell', pagina: 'https://www.brainyquote.com/authors/joni-mitchell-quotes' },
  { slug: 'david-bowie', pagina: 'https://www.brainyquote.com/authors/david-bowie-quotes' },
  { slug: 'duke-ellington', pagina: 'https://www.brainyquote.com/authors/duke-ellington-quotes' },
  { slug: 'leonard-bernstein', pagina: 'https://www.brainyquote.com/authors/leonard-bernstein-quotes' },
  { slug: 'pablo-casals', pagina: 'https://www.brainyquote.com/authors/pablo-casals-quotes' },
  { slug: 'marc-chagall', pagina: 'https://www.brainyquote.com/authors/marc-chagall-quotes' },
  { slug: 'joan-miro', pagina: 'https://www.brainyquote.com/authors/joan-miro-quotes' },
  { slug: 'ansel-adams', pagina: 'https://www.brainyquote.com/authors/ansel-adams-quotes' },
  { slug: 'martha-graham', pagina: 'https://www.brainyquote.com/authors/martha-graham-quotes' },
  { slug: 'tom-hanks', pagina: 'https://www.brainyquote.com/authors/tom-hanks-quotes' },
  { slug: 'meryl-streep', pagina: 'https://www.brainyquote.com/authors/meryl-streep-quotes' },
  { slug: 'clint-eastwood', pagina: 'https://www.brainyquote.com/authors/clint-eastwood-quotes' },
  { slug: 'paul-newman', pagina: 'https://www.brainyquote.com/authors/paul-newman-quotes' },
  { slug: 'elizabeth-taylor', pagina: 'https://www.brainyquote.com/authors/elizabeth-taylor-quotes' },
  { slug: 'ingrid-bergman', pagina: 'https://www.brainyquote.com/authors/ingrid-bergman-quotes' },
  { slug: 'woody-allen', pagina: 'https://www.brainyquote.com/authors/woody-allen-quotes' },
  { slug: 'steven-spielberg', pagina: 'https://www.brainyquote.com/authors/steven-spielberg-quotes' },
  { slug: 'mel-brooks', pagina: 'https://www.brainyquote.com/authors/mel-brooks-quotes' },
  { slug: 'betty-white', pagina: 'https://www.brainyquote.com/authors/betty-white-quotes' },
  { slug: 'bob-hope', pagina: 'https://www.brainyquote.com/authors/bob-hope-quotes' },
  { slug: 'serena-williams', pagina: 'https://www.brainyquote.com/authors/serena-williams-quotes' },
  { slug: 'kareem-abdul-jabbar', pagina: 'https://www.brainyquote.com/authors/kareem-abdul-jabbar-quotes' },
  { slug: 'bill-russell', pagina: 'https://www.brainyquote.com/authors/bill-russell-quotes' },
  { slug: 'jesse-owens', pagina: 'https://www.brainyquote.com/authors/jesse-owens-quotes' },
  { slug: 'arnold-palmer', pagina: 'https://www.brainyquote.com/authors/arnold-palmer-quotes' },
  { slug: 'jack-nicklaus', pagina: 'https://www.brainyquote.com/authors/jack-nicklaus-quotes' },
  { slug: 'mike-krzyzewski', pagina: 'https://www.brainyquote.com/authors/mike-krzyzewski-quotes' },
  { slug: 'phil-jackson', pagina: 'https://www.brainyquote.com/authors/phil-jackson-quotes' },
  { slug: 'buzz-aldrin', pagina: 'https://www.brainyquote.com/authors/buzz-aldrin-quotes' },
  { slug: 'temple-grandin', pagina: 'https://www.brainyquote.com/authors/temple-grandin-quotes' },
  { slug: 'alvin-toffler', pagina: 'https://www.brainyquote.com/authors/alvin-toffler-quotes' },
  { slug: 'lee-iacocca', pagina: 'https://www.brainyquote.com/authors/lee-iacocca-quotes' },
  { slug: 'steve-wozniak', pagina: 'https://www.brainyquote.com/authors/steve-wozniak-quotes' },
  { slug: 'susan-sontag', pagina: 'https://www.brainyquote.com/authors/susan-sontag-quotes' },
  { slug: 'gloria-steinem', pagina: 'https://www.brainyquote.com/authors/gloria-steinem-quotes' },
  { slug: 'audre-lorde', pagina: 'https://www.brainyquote.com/authors/audre-lorde-quotes' },
  { slug: 'joseph-heller', pagina: 'https://www.brainyquote.com/authors/joseph-heller-quotes' },
  { slug: 'norman-mailer', pagina: 'https://www.brainyquote.com/authors/norman-mailer-quotes' },
  { slug: 'edith-piaf', pagina: 'https://www.brainyquote.com/authors/edith-piaf-quotes' },
  { slug: 'lee-kuan-yew', pagina: 'https://www.brainyquote.com/authors/lee-kuan-yew-quotes' },
  { slug: 'mijail-gorbachov', pagina: 'https://www.brainyquote.com/authors/mikhail-gorbachev-quotes' },
  { slug: 'vaclav-havel', pagina: 'https://www.brainyquote.com/authors/vaclav-havel-quotes' },
  { slug: 'shirin-ebadi', pagina: 'https://www.brainyquote.com/authors/shirin-ebadi-quotes' },
  { slug: 'shimon-peres', pagina: 'https://www.brainyquote.com/authors/shimon-peres-quotes' },
  { slug: 'jacinda-ardern', pagina: 'https://www.brainyquote.com/authors/jacinda-ardern-quotes' },
  { slug: 'hillary-clinton', pagina: 'https://www.brainyquote.com/authors/hillary-clinton-quotes' },
  { slug: 'george-h-w-bush', pagina: 'https://www.brainyquote.com/authors/george-h-w-bush-quotes' },
  { slug: 'gerald-ford', pagina: 'https://www.brainyquote.com/authors/gerald-r-ford-quotes' },
  { slug: 'richard-nixon', pagina: 'https://www.brainyquote.com/authors/richard-m-nixon-quotes' },
  { slug: 'dag-hammarskjold', pagina: 'https://www.brainyquote.com/authors/dag-hammarskjold-quotes' },
  { slug: 'ban-ki-moon', pagina: 'https://www.brainyquote.com/authors/ban-ki-moon-quotes' },
  { slug: 'larry-page', pagina: 'https://www.brainyquote.com/authors/larry-page-quotes' },
  { slug: 'mark-zuckerberg', pagina: 'https://www.brainyquote.com/authors/mark-zuckerberg-quotes' },
  { slug: 'sheryl-sandberg', pagina: 'https://www.brainyquote.com/authors/sheryl-sandberg-quotes' },
  { slug: 'satya-nadella', pagina: 'https://www.brainyquote.com/authors/satya-nadella-quotes' },
  { slug: 'jack-ma', pagina: 'https://www.brainyquote.com/authors/jack-ma-quotes' },
  { slug: 'howard-schultz', pagina: 'https://www.brainyquote.com/authors/howard-schultz-quotes' },
  { slug: 'phil-knight', pagina: 'https://www.brainyquote.com/authors/phil-knight-quotes' },
  { slug: 'estee-lauder', pagina: 'https://www.brainyquote.com/authors/estee-lauder-quotes' },
  { slug: 'mary-kay-ash', pagina: 'https://www.brainyquote.com/authors/mary-kay-ash-quotes' },
  { slug: 'indra-nooyi', pagina: 'https://www.brainyquote.com/authors/indra-nooyi-quotes' },
  { slug: 'usain-bolt', pagina: 'https://www.brainyquote.com/authors/usain-bolt-quotes' },
  { slug: 'michael-phelps', pagina: 'https://www.brainyquote.com/authors/michael-phelps-quotes' },
  { slug: 'lionel-messi', pagina: 'https://www.brainyquote.com/authors/lionel-messi-quotes' },
  { slug: 'roger-federer', pagina: 'https://www.brainyquote.com/authors/roger-federer-quotes' },
  { slug: 'tiger-woods', pagina: 'https://www.brainyquote.com/authors/tiger-woods-quotes' },
  { slug: 'mia-hamm', pagina: 'https://www.brainyquote.com/authors/mia-hamm-quotes' },
  { slug: 'magic-johnson', pagina: 'https://www.brainyquote.com/authors/magic-johnson-quotes' },
  { slug: 'lebron-james', pagina: 'https://www.brainyquote.com/authors/lebron-james-quotes' },
  { slug: 'tom-brady', pagina: 'https://www.brainyquote.com/authors/tom-brady-quotes' },
  { slug: 'diego-maradona', pagina: 'https://www.brainyquote.com/authors/diego-maradona-quotes' },
  { slug: 'will-smith', pagina: 'https://www.brainyquote.com/authors/will-smith-quotes' },
  { slug: 'robert-de-niro', pagina: 'https://www.brainyquote.com/authors/robert-de-niro-quotes' },
  { slug: 'al-pacino', pagina: 'https://www.brainyquote.com/authors/al-pacino-quotes' },
  { slug: 'harrison-ford', pagina: 'https://www.brainyquote.com/authors/harrison-ford-quotes' },
  { slug: 'sophia-loren', pagina: 'https://www.brainyquote.com/authors/sophia-loren-quotes' },
  { slug: 'marlon-brando', pagina: 'https://www.brainyquote.com/authors/marlon-brando-quotes' },
  { slug: 'steve-martin', pagina: 'https://www.brainyquote.com/authors/steve-martin-quotes' },
  { slug: 'jerry-seinfeld', pagina: 'https://www.brainyquote.com/authors/jerry-seinfeld-quotes' },
  { slug: 'jackie-chan', pagina: 'https://www.brainyquote.com/authors/jackie-chan-quotes' },
  { slug: 'julie-andrews', pagina: 'https://www.brainyquote.com/authors/julie-andrews-quotes' },
  { slug: 'neil-gaiman', pagina: 'https://www.brainyquote.com/authors/neil-gaiman-quotes' },
  { slug: 'khaled-hosseini', pagina: 'https://www.brainyquote.com/authors/khaled-hosseini-quotes' },
  { slug: 'chinua-achebe', pagina: 'https://www.brainyquote.com/authors/chinua-achebe-quotes' },
  { slug: 'nadine-gordimer', pagina: 'https://www.brainyquote.com/authors/nadine-gordimer-quotes' },
  { slug: 'wole-soyinka', pagina: 'https://www.brainyquote.com/authors/wole-soyinka-quotes' },
  { slug: 'kazuo-ishiguro', pagina: 'https://www.brainyquote.com/authors/kazuo-ishiguro-quotes' },
  { slug: 'salman-rushdie', pagina: 'https://www.brainyquote.com/authors/salman-rushdie-quotes' },
  { slug: 'cormac-mccarthy', pagina: 'https://www.brainyquote.com/authors/cormac-mccarthy-quotes' },
  { slug: 'john-green', pagina: 'https://www.brainyquote.com/authors/john-green-quotes' },
  { slug: 'joe-biden', pagina: 'https://www.brainyquote.com/authors/joe-biden-quotes' },
  { slug: 'george-w-bush', pagina: 'https://www.brainyquote.com/authors/george-w-bush-quotes' },
  { slug: 'tony-blair', pagina: 'https://www.brainyquote.com/authors/tony-blair-quotes' },
  { slug: 'justin-trudeau', pagina: 'https://www.brainyquote.com/authors/justin-trudeau-quotes' },
  { slug: 'emmanuel-macron', pagina: 'https://www.brainyquote.com/authors/emmanuel-macron-quotes' },
  { slug: 'francois-mitterrand', pagina: 'https://www.brainyquote.com/authors/francois-mitterrand-quotes' },
  { slug: 'simone-veil', pagina: 'https://www.brainyquote.com/authors/simone-veil-quotes' },
  { slug: 'condoleezza-rice', pagina: 'https://www.brainyquote.com/authors/condoleezza-rice-quotes' },
  { slug: 'madeleine-albright', pagina: 'https://www.brainyquote.com/authors/madeleine-albright-quotes' },
  { slug: 'al-gore', pagina: 'https://www.brainyquote.com/authors/al-gore-quotes' },
  { slug: 'john-mccain', pagina: 'https://www.brainyquote.com/authors/john-mccain-quotes' },
  { slug: 'nassim-nicholas-taleb', pagina: 'https://www.brainyquote.com/authors/nassim-nicholas-taleb-quotes' },
  { slug: 'alain-de-botton', pagina: 'https://www.brainyquote.com/authors/alain-de-botton-quotes' },
  { slug: 'tim-cook', pagina: 'https://www.brainyquote.com/authors/tim-cook-quotes' },
  { slug: 'sundar-pichai', pagina: 'https://www.brainyquote.com/authors/sundar-pichai-quotes' },
  { slug: 'jack-welch', pagina: 'https://www.brainyquote.com/authors/jack-welch-quotes' },
  { slug: 'arianna-huffington', pagina: 'https://www.brainyquote.com/authors/arianna-huffington-quotes' },
  { slug: 'ray-dalio', pagina: 'https://www.brainyquote.com/authors/ray-dalio-quotes' },
  { slug: 'ralph-lauren', pagina: 'https://www.brainyquote.com/authors/ralph-lauren-quotes' },
  { slug: 'giorgio-armani', pagina: 'https://www.brainyquote.com/authors/giorgio-armani-quotes' },
  { slug: 'karl-lagerfeld', pagina: 'https://www.brainyquote.com/authors/karl-lagerfeld-quotes' },
  { slug: 'yves-saint-laurent', pagina: 'https://www.brainyquote.com/authors/yves-saint-laurent-quotes' },
  { slug: 'cristiano-ronaldo', pagina: 'https://www.brainyquote.com/authors/cristiano-ronaldo-quotes' },
  { slug: 'zinedine-zidane', pagina: 'https://www.brainyquote.com/authors/zinedine-zidane-quotes' },
  { slug: 'pep-guardiola', pagina: 'https://www.brainyquote.com/authors/pep-guardiola-quotes' },
  { slug: 'simone-biles', pagina: 'https://www.brainyquote.com/authors/simone-biles-quotes' },
  { slug: 'leonardo-dicaprio', pagina: 'https://www.brainyquote.com/authors/leonardo-dicaprio-quotes' },
  { slug: 'angelina-jolie', pagina: 'https://www.brainyquote.com/authors/angelina-jolie-quotes' },
  { slug: 'emma-watson', pagina: 'https://www.brainyquote.com/authors/emma-watson-quotes' },
  { slug: 'natalie-portman', pagina: 'https://www.brainyquote.com/authors/natalie-portman-quotes' },
  { slug: 'george-clooney', pagina: 'https://www.brainyquote.com/authors/george-clooney-quotes' },
  { slug: 'anthony-hopkins', pagina: 'https://www.brainyquote.com/authors/anthony-hopkins-quotes' },
  { slug: 'julia-roberts', pagina: 'https://www.brainyquote.com/authors/julia-roberts-quotes' },
  { slug: 'matthew-mcconaughey', pagina: 'https://www.brainyquote.com/authors/matthew-mcconaughey-quotes' },
  { slug: 'ellen-degeneres', pagina: 'https://www.brainyquote.com/authors/ellen-degeneres-quotes' },
  { slug: 'penelope-cruz', pagina: 'https://www.brainyquote.com/authors/penelope-cruz-quotes' },
  { slug: 'antonio-banderas', pagina: 'https://www.brainyquote.com/authors/antonio-banderas-quotes' },
  { slug: 'salma-hayek', pagina: 'https://www.brainyquote.com/authors/salma-hayek-quotes' },
  { slug: 'guillermo-del-toro', pagina: 'https://www.brainyquote.com/authors/guillermo-del-toro-quotes' },
  { slug: 'dan-brown', pagina: 'https://www.brainyquote.com/authors/dan-brown-quotes' },
  { slug: 'john-grisham', pagina: 'https://www.brainyquote.com/authors/john-grisham-quotes' },
  { slug: 'alice-walker', pagina: 'https://www.brainyquote.com/authors/alice-walker-quotes' },
  { slug: 'ian-mcewan', pagina: 'https://www.brainyquote.com/authors/ian-mcewan-quotes' },
  { slug: 'zadie-smith', pagina: 'https://www.brainyquote.com/authors/zadie-smith-quotes' },
  { slug: 'chimamanda-ngozi-adichie', pagina: 'https://www.brainyquote.com/authors/chimamanda-ngozi-adichie-quotes' },
  { slug: 'elif-shafak', pagina: 'https://www.brainyquote.com/authors/elif-shafak-quotes' },
  { slug: 'alessandro-baricco', pagina: 'https://www.brainyquote.com/authors/alessandro-baricco-quotes' },
  { slug: 'natalia-ginzburg', pagina: 'https://www.brainyquote.com/authors/natalia-ginzburg-quotes' },
  { slug: 'marguerite-duras', pagina: 'https://www.brainyquote.com/authors/marguerite-duras-quotes' },
  { slug: 'amelie-nothomb', pagina: 'https://www.brainyquote.com/authors/amelie-nothomb-quotes' },
  { slug: 'annie-ernaux', pagina: 'https://www.brainyquote.com/authors/annie-ernaux-quotes' },
  { slug: 'rosa-montero', pagina: 'https://www.brainyquote.com/authors/rosa-montero-quotes' },
  { slug: 'jordan-peterson', pagina: 'https://www.brainyquote.com/authors/jordan-peterson-quotes' },
  { slug: 'sam-harris', pagina: 'https://www.brainyquote.com/authors/sam-harris-quotes' },
  { slug: 'brian-greene', pagina: 'https://www.brainyquote.com/authors/brian-greene-quotes' },
  { slug: 'atul-gawande', pagina: 'https://www.brainyquote.com/authors/atul-gawande-quotes' },
  { slug: 'daniel-goleman', pagina: 'https://www.brainyquote.com/authors/daniel-goleman-quotes' },
  { slug: 'angela-duckworth', pagina: 'https://www.brainyquote.com/authors/angela-duckworth-quotes' },
  { slug: 'adam-grant', pagina: 'https://www.brainyquote.com/authors/adam-grant-quotes' },
  { slug: 'ryan-holiday', pagina: 'https://www.brainyquote.com/authors/ryan-holiday-quotes' },
  { slug: 'robin-sharma', pagina: 'https://www.brainyquote.com/authors/robin-sharma-quotes' },
  { slug: 'byron-katie', pagina: 'https://www.brainyquote.com/authors/byron-katie-quotes' },
  { slug: 'miguel-ruiz', pagina: 'https://www.brainyquote.com/authors/don-miguel-ruiz-quotes' },
  { slug: 'elizabeth-gilbert', pagina: 'https://www.brainyquote.com/authors/elizabeth-gilbert-quotes' },
  { slug: 'anne-lamott', pagina: 'https://www.brainyquote.com/authors/anne-lamott-quotes' },
  { slug: 'kamala-harris', pagina: 'https://www.brainyquote.com/authors/kamala-harris-quotes' },
  { slug: 'bernie-sanders', pagina: 'https://www.brainyquote.com/authors/bernie-sanders-quotes' },
  { slug: 'aung-san-suu-kyi', pagina: 'https://www.brainyquote.com/authors/aung-san-suu-kyi-quotes' },
  { slug: 'benazir-bhutto', pagina: 'https://www.brainyquote.com/authors/benazir-bhutto-quotes' },
  { slug: 'fidel-castro', pagina: 'https://www.brainyquote.com/authors/fidel-castro-quotes' },
  { slug: 'boris-johnson', pagina: 'https://www.brainyquote.com/authors/boris-johnson-quotes' },
  { slug: 'angela-davis', pagina: 'https://www.brainyquote.com/authors/angela-davis-quotes' },
  { slug: 'ralph-nader', pagina: 'https://www.brainyquote.com/authors/ralph-nader-quotes' },
  { slug: 'greta-thunberg', pagina: 'https://www.brainyquote.com/authors/greta-thunberg-quotes' },
  { slug: 'jesse-jackson', pagina: 'https://www.brainyquote.com/authors/jesse-jackson-quotes' },
  { slug: 'harvey-milk', pagina: 'https://www.brainyquote.com/authors/harvey-milk-quotes' },
  { slug: 'rigoberta-menchu', pagina: 'https://www.brainyquote.com/authors/rigoberta-menchu-quotes' },
  { slug: 'sonia-sotomayor', pagina: 'https://www.brainyquote.com/authors/sonia-sotomayor-quotes' },
  { slug: 'dwayne-johnson', pagina: 'https://www.brainyquote.com/authors/dwayne-johnson-quotes' },
  { slug: 'tom-cruise', pagina: 'https://www.brainyquote.com/authors/tom-cruise-quotes' },
  { slug: 'brad-pitt', pagina: 'https://www.brainyquote.com/authors/brad-pitt-quotes' },
  { slug: 'jennifer-aniston', pagina: 'https://www.brainyquote.com/authors/jennifer-aniston-quotes' },
  { slug: 'sandra-bullock', pagina: 'https://www.brainyquote.com/authors/sandra-bullock-quotes' },
  { slug: 'hugh-jackman', pagina: 'https://www.brainyquote.com/authors/hugh-jackman-quotes' },
  { slug: 'viola-davis', pagina: 'https://www.brainyquote.com/authors/viola-davis-quotes' },
  { slug: 'kevin-hart', pagina: 'https://www.brainyquote.com/authors/kevin-hart-quotes' },
  { slug: 'lady-gaga', pagina: 'https://www.brainyquote.com/authors/lady-gaga-quotes' },
  { slug: 'taylor-swift', pagina: 'https://www.brainyquote.com/authors/taylor-swift-quotes' },
  { slug: 'beyonce', pagina: 'https://www.brainyquote.com/authors/beyonce-knowles-quotes' },
  { slug: 'shakira', pagina: 'https://www.brainyquote.com/authors/shakira-quotes' },
  { slug: 'bono', pagina: 'https://www.brainyquote.com/authors/bono-quotes' },
  { slug: 'george-saunders', pagina: 'https://www.brainyquote.com/authors/george-saunders-quotes' },
  { slug: 'jhumpa-lahiri', pagina: 'https://www.brainyquote.com/authors/jhumpa-lahiri-quotes' },
  { slug: 'arundhati-roy', pagina: 'https://www.brainyquote.com/authors/arundhati-roy-quotes' },
  { slug: 'orhan-pamuk', pagina: 'https://www.brainyquote.com/authors/orhan-pamuk-quotes' },
  { slug: 'chuck-palahniuk', pagina: 'https://www.brainyquote.com/authors/chuck-palahniuk-quotes' },
  { slug: 'nora-ephron', pagina: 'https://www.brainyquote.com/authors/nora-ephron-quotes' },
  { slug: 'fran-lebowitz', pagina: 'https://www.brainyquote.com/authors/fran-lebowitz-quotes' },
  { slug: 'david-foster-wallace', pagina: 'https://www.brainyquote.com/authors/david-foster-wallace-quotes' },
  { slug: 'barbara-kingsolver', pagina: 'https://www.brainyquote.com/authors/barbara-kingsolver-quotes' },
  { slug: 'amy-tan', pagina: 'https://www.brainyquote.com/authors/amy-tan-quotes' },
  { slug: 'octavia-butler', pagina: 'https://www.brainyquote.com/authors/octavia-e-butler-quotes' },
  { slug: 'junot-diaz', pagina: 'https://www.brainyquote.com/authors/junot-diaz-quotes' },
  { slug: 'sandra-cisneros', pagina: 'https://www.brainyquote.com/authors/sandra-cisneros-quotes' },
  { slug: 'philip-k-dick', pagina: 'https://www.brainyquote.com/authors/philip-k-dick-quotes' },
  { slug: 'allen-ginsberg', pagina: 'https://www.brainyquote.com/authors/allen-ginsberg-quotes' },
  { slug: 'hunter-s-thompson', pagina: 'https://www.brainyquote.com/authors/hunter-s-thompson-quotes' },
  { slug: 'tom-robbins', pagina: 'https://www.brainyquote.com/authors/tom-robbins-quotes' },
  { slug: 'dorothy-parker', pagina: 'https://www.brainyquote.com/authors/dorothy-parker-quotes' },
  { slug: 'james-thurber', pagina: 'https://www.brainyquote.com/authors/james-thurber-quotes' },
  { slug: 'shel-silverstein', pagina: 'https://www.brainyquote.com/authors/shel-silverstein-quotes' },
  { slug: 'beverly-cleary', pagina: 'https://www.brainyquote.com/authors/beverly-cleary-quotes' },
  { slug: 'judy-blume', pagina: 'https://www.brainyquote.com/authors/judy-blume-quotes' },
  { slug: 'jay-leno', pagina: 'https://www.brainyquote.com/authors/jay-leno-quotes' },
  { slug: 'johnny-carson', pagina: 'https://www.brainyquote.com/authors/johnny-carson-quotes' },
  { slug: 'richard-pryor', pagina: 'https://www.brainyquote.com/authors/richard-pryor-quotes' },
  { slug: 'joan-rivers', pagina: 'https://www.brainyquote.com/authors/joan-rivers-quotes' },
  { slug: 'bill-murray', pagina: 'https://www.brainyquote.com/authors/bill-murray-quotes' },
  { slug: 'jack-nicholson', pagina: 'https://www.brainyquote.com/authors/jack-nicholson-quotes' },
  { slug: 'humphrey-bogart', pagina: 'https://www.brainyquote.com/authors/humphrey-bogart-quotes' },
  { slug: 'cary-grant', pagina: 'https://www.brainyquote.com/authors/cary-grant-quotes' },
  { slug: 'bette-davis', pagina: 'https://www.brainyquote.com/authors/bette-davis-quotes' },
  { slug: 'grace-kelly', pagina: 'https://www.brainyquote.com/authors/grace-kelly-quotes' },
  { slug: 'anthony-bourdain', pagina: 'https://www.brainyquote.com/authors/anthony-bourdain-quotes' },
  { slug: 'julia-child', pagina: 'https://www.brainyquote.com/authors/julia-child-quotes' },
  { slug: 'martha-stewart', pagina: 'https://www.brainyquote.com/authors/martha-stewart-quotes' },
  { slug: 'mike-tyson', pagina: 'https://www.brainyquote.com/authors/mike-tyson-quotes' },
  { slug: 'joe-namath', pagina: 'https://www.brainyquote.com/authors/joe-namath-quotes' },
  { slug: 'larry-bird', pagina: 'https://www.brainyquote.com/authors/larry-bird-quotes' },
  { slug: 'sylvester-stallone', pagina: 'https://www.brainyquote.com/authors/sylvester-stallone-quotes' },
  { slug: 'nicole-kidman', pagina: 'https://www.brainyquote.com/authors/nicole-kidman-quotes' },
  { slug: 'johnny-depp', pagina: 'https://www.brainyquote.com/authors/johnny-depp-quotes' },
  { slug: 'will-ferrell', pagina: 'https://www.brainyquote.com/authors/will-ferrell-quotes' },
  { slug: 'bob-ross', pagina: 'https://www.brainyquote.com/authors/bob-ross-quotes' },
  { slug: 'mister-t', pagina: 'https://www.brainyquote.com/authors/mr-t-quotes' },
  { slug: 'gary-vaynerchuk', pagina: 'https://www.brainyquote.com/authors/gary-vaynerchuk-quotes' },
  { slug: 'tim-ferriss', pagina: 'https://www.brainyquote.com/authors/tim-ferriss-quotes' },
  { slug: 'naval-ravikant', pagina: 'https://www.brainyquote.com/authors/naval-ravikant-quotes' },
  { slug: 'sadhguru', pagina: 'https://www.brainyquote.com/authors/sadhguru-quotes' },
  { slug: 'diego-rivera', pagina: 'https://www.brainyquote.com/authors/diego-rivera-quotes' },
  { slug: 'luis-bunuel', pagina: 'https://www.brainyquote.com/authors/luis-bunuel-quotes' },
  { slug: 'pedro-almodovar', pagina: 'https://www.brainyquote.com/authors/pedro-almodovar-quotes' },
  { slug: 'alejandro-gonzalez-inarritu', pagina: 'https://www.brainyquote.com/authors/alejandro-gonzalez-inarritu-quotes' },
  { slug: 'joaquin-sabina', pagina: 'https://www.brainyquote.com/authors/joaquin-sabina-quotes' },
  { slug: 'joan-manuel-serrat', pagina: 'https://www.brainyquote.com/authors/joan-manuel-serrat-quotes' },
  { slug: 'silvio-rodriguez', pagina: 'https://www.brainyquote.com/authors/silvio-rodriguez-quotes' },
  { slug: 'celia-cruz', pagina: 'https://www.brainyquote.com/authors/celia-cruz-quotes' },
  { slug: 'ruben-blades', pagina: 'https://www.brainyquote.com/authors/ruben-blades-quotes' },
  { slug: 'carlos-santana', pagina: 'https://www.brainyquote.com/authors/carlos-santana-quotes' },
  { slug: 'gloria-estefan', pagina: 'https://www.brainyquote.com/authors/gloria-estefan-quotes' },
  { slug: 'dolores-huerta', pagina: 'https://www.brainyquote.com/authors/dolores-huerta-quotes' },
  { slug: 'michelle-bachelet', pagina: 'https://www.brainyquote.com/authors/michelle-bachelet-quotes' },
  { slug: 'cantinflas', pagina: 'https://www.brainyquote.com/authors/cantinflas-quotes' },
  { slug: 'antonio-gala', pagina: 'https://www.brainyquote.com/authors/antonio-gala-quotes' },
  { slug: 'victor-jara', pagina: 'https://www.brainyquote.com/authors/victor-jara-quotes' },
  { slug: 'ricky-martin', pagina: 'https://www.brainyquote.com/authors/ricky-martin-quotes' },
  { slug: 'ringo-starr', pagina: 'https://www.brainyquote.com/authors/ringo-starr-quotes' },
  { slug: 'mick-jagger', pagina: 'https://www.brainyquote.com/authors/mick-jagger-quotes' },
  { slug: 'keith-richards', pagina: 'https://www.brainyquote.com/authors/keith-richards-quotes' },
  { slug: 'elton-john', pagina: 'https://www.brainyquote.com/authors/elton-john-quotes' },
  { slug: 'freddie-mercury', pagina: 'https://www.brainyquote.com/authors/freddie-mercury-quotes' },
  { slug: 'prince', pagina: 'https://www.brainyquote.com/authors/prince-quotes' },
  { slug: 'madonna', pagina: 'https://www.brainyquote.com/authors/madonna-quotes' },
  { slug: 'cher', pagina: 'https://www.brainyquote.com/authors/cher-quotes' },
  { slug: 'janis-joplin', pagina: 'https://www.brainyquote.com/authors/janis-joplin-quotes' },
  { slug: 'kurt-cobain', pagina: 'https://www.brainyquote.com/authors/kurt-cobain-quotes' },
  { slug: 'adele', pagina: 'https://www.brainyquote.com/authors/adele-quotes' },
  { slug: 'ed-sheeran', pagina: 'https://www.brainyquote.com/authors/ed-sheeran-quotes' },
  { slug: 'stevie-wonder', pagina: 'https://www.brainyquote.com/authors/stevie-wonder-quotes' },
  { slug: 'tina-turner', pagina: 'https://www.brainyquote.com/authors/tina-turner-quotes' },
  { slug: 'whitney-houston', pagina: 'https://www.brainyquote.com/authors/whitney-houston-quotes' },
  { slug: 'michael-jackson', pagina: 'https://www.brainyquote.com/authors/michael-jackson-quotes' },
  { slug: 'frank-zappa', pagina: 'https://www.brainyquote.com/authors/frank-zappa-quotes' },
  { slug: 'neil-young', pagina: 'https://www.brainyquote.com/authors/neil-young-quotes' },
  { slug: 'tom-waits', pagina: 'https://www.brainyquote.com/authors/tom-waits-quotes' },
  { slug: 'patti-smith', pagina: 'https://www.brainyquote.com/authors/patti-smith-quotes' },
  { slug: 'lou-reed', pagina: 'https://www.brainyquote.com/authors/lou-reed-quotes' },
  { slug: 'ozzy-osbourne', pagina: 'https://www.brainyquote.com/authors/ozzy-osbourne-quotes' },
  { slug: 'dave-grohl', pagina: 'https://www.brainyquote.com/authors/dave-grohl-quotes' },
  { slug: 'jon-bon-jovi', pagina: 'https://www.brainyquote.com/authors/jon-bon-jovi-quotes' },
  { slug: 'billy-joel', pagina: 'https://www.brainyquote.com/authors/billy-joel-quotes' },
  { slug: 'paul-simon', pagina: 'https://www.brainyquote.com/authors/paul-simon-quotes' },
  { slug: 'james-taylor', pagina: 'https://www.brainyquote.com/authors/james-taylor-quotes' },
  { slug: 'yoko-ono', pagina: 'https://www.brainyquote.com/authors/yoko-ono-quotes' },
  { slug: 'miles-davis', pagina: 'https://www.brainyquote.com/authors/miles-davis-quotes' },
  { slug: 'dizzy-gillespie', pagina: 'https://www.brainyquote.com/authors/dizzy-gillespie-quotes' },
  { slug: 'chuck-berry', pagina: 'https://www.brainyquote.com/authors/chuck-berry-quotes' },
  { slug: 'little-richard', pagina: 'https://www.brainyquote.com/authors/little-richard-quotes' },
  { slug: 'roy-orbison', pagina: 'https://www.brainyquote.com/authors/roy-orbison-quotes' },
  { slug: 'jerry-garcia', pagina: 'https://www.brainyquote.com/authors/jerry-garcia-quotes' },
  { slug: 'katy-perry', pagina: 'https://www.brainyquote.com/authors/katy-perry-quotes' },
  { slug: 'astor-piazzolla', pagina: 'https://www.brainyquote.com/authors/astor-piazzolla-quotes' },
  { slug: 'caetano-veloso', pagina: 'https://www.brainyquote.com/authors/caetano-veloso-quotes' },
  { slug: 'chico-buarque', pagina: 'https://www.brainyquote.com/authors/chico-buarque-quotes' },
  { slug: 'paco-de-lucia', pagina: 'https://www.brainyquote.com/authors/paco-de-lucia-quotes' },
  { slug: 'camaron-de-la-isla', pagina: 'https://www.brainyquote.com/authors/camaron-de-la-isla-quotes' },
  { slug: 'rocio-jurado', pagina: 'https://www.brainyquote.com/authors/rocio-jurado-quotes' },
  { slug: 'violeta-parra', pagina: 'https://www.brainyquote.com/authors/violeta-parra-quotes' },
  { slug: 'chavela-vargas', pagina: 'https://www.brainyquote.com/authors/chavela-vargas-quotes' },
  { slug: 'juan-gabriel', pagina: 'https://www.brainyquote.com/authors/juan-gabriel-quotes' },
  { slug: 'vicente-fernandez', pagina: 'https://www.brainyquote.com/authors/vicente-fernandez-quotes' },
  { slug: 'alejandro-sanz', pagina: 'https://www.brainyquote.com/authors/alejandro-sanz-quotes' },
  { slug: 'miguel-bose', pagina: 'https://www.brainyquote.com/authors/miguel-bose-quotes' },
  { slug: 'fito-paez', pagina: 'https://www.brainyquote.com/authors/fito-paez-quotes' },
  { slug: 'charly-garcia', pagina: 'https://www.brainyquote.com/authors/charly-garcia-quotes' },
  { slug: 'gustavo-cerati', pagina: 'https://www.brainyquote.com/authors/gustavo-cerati-quotes' },
  { slug: 'jorge-drexler', pagina: 'https://www.brainyquote.com/authors/jorge-drexler-quotes' },
  { slug: 'robert-redford', pagina: 'https://www.brainyquote.com/authors/robert-redford-quotes' },
  { slug: 'sean-connery', pagina: 'https://www.brainyquote.com/authors/sean-connery-quotes' },
  { slug: 'scarlett-johansson', pagina: 'https://www.brainyquote.com/authors/scarlett-johansson-quotes' },
  { slug: 'chuck-norris', pagina: 'https://www.brainyquote.com/authors/chuck-norris-quotes' },
  { slug: 'peyton-manning', pagina: 'https://www.brainyquote.com/authors/peyton-manning-quotes' },
  { slug: 'shaquille-o-neal', pagina: 'https://www.brainyquote.com/authors/shaquille-oneal-quotes' },
  { slug: 'martina-navratilova', pagina: 'https://www.brainyquote.com/authors/martina-navratilova-quotes' },
  { slug: 'steffi-graf', pagina: 'https://www.brainyquote.com/authors/steffi-graf-quotes' },
  { slug: 'andre-agassi', pagina: 'https://www.brainyquote.com/authors/andre-agassi-quotes' },
  { slug: 'novak-djokovic', pagina: 'https://www.brainyquote.com/authors/novak-djokovic-quotes' },
  { slug: 'carl-lewis', pagina: 'https://www.brainyquote.com/authors/carl-lewis-quotes' },
  { slug: 'adam-sandler', pagina: 'https://www.brainyquote.com/authors/adam-sandler-quotes' },
  { slug: 'conan-o-brien', pagina: 'https://www.brainyquote.com/authors/conan-obrien-quotes' },
  { slug: 'david-letterman', pagina: 'https://www.brainyquote.com/authors/david-letterman-quotes' },
  { slug: 'stephen-colbert', pagina: 'https://www.brainyquote.com/authors/stephen-colbert-quotes' },
  { slug: 'jon-stewart', pagina: 'https://www.brainyquote.com/authors/jon-stewart-quotes' },
  { slug: 'chris-rock', pagina: 'https://www.brainyquote.com/authors/chris-rock-quotes' },
  { slug: 'eddie-murphy', pagina: 'https://www.brainyquote.com/authors/eddie-murphy-quotes' },
  { slug: 'dave-chappelle', pagina: 'https://www.brainyquote.com/authors/dave-chappelle-quotes' },
  { slug: 'amy-poehler', pagina: 'https://www.brainyquote.com/authors/amy-poehler-quotes' },
  { slug: 'tina-fey', pagina: 'https://www.brainyquote.com/authors/tina-fey-quotes' },
  { slug: 'joel-osteen', pagina: 'https://www.brainyquote.com/authors/joel-osteen-quotes' },
  { slug: 'bill-nye', pagina: 'https://www.brainyquote.com/authors/bill-nye-quotes' },
  { slug: 'george-r-r-martin', pagina: 'https://www.brainyquote.com/authors/george-r-r-martin-quotes' },
  { slug: 'juanes', pagina: 'https://www.brainyquote.com/authors/juanes-quotes' },
  { slug: 'julio-iglesias', pagina: 'https://www.brainyquote.com/authors/julio-iglesias-quotes' },
  { slug: 'enrique-iglesias', pagina: 'https://www.brainyquote.com/authors/enrique-iglesias-quotes' },
  { slug: 'marc-anthony', pagina: 'https://www.brainyquote.com/authors/marc-anthony-quotes' },
  { slug: 'jennifer-lopez', pagina: 'https://www.brainyquote.com/authors/jennifer-lopez-quotes' },
  { slug: 'javier-bardem', pagina: 'https://www.brainyquote.com/authors/javier-bardem-quotes' },
  { slug: 'alfonso-cuaron', pagina: 'https://www.brainyquote.com/authors/alfonso-cuaron-quotes' },
  { slug: 'gael-garcia-bernal', pagina: 'https://www.brainyquote.com/authors/gael-garcia-bernal-quotes' },
  { slug: 'diego-luna', pagina: 'https://www.brainyquote.com/authors/diego-luna-quotes' },
  { slug: 'sofia-vergara', pagina: 'https://www.brainyquote.com/authors/sofia-vergara-quotes' },
  { slug: 'eva-longoria', pagina: 'https://www.brainyquote.com/authors/eva-longoria-quotes' },
  { slug: 'rita-moreno', pagina: 'https://www.brainyquote.com/authors/rita-moreno-quotes' },
  { slug: 'kate-winslet', pagina: 'https://www.brainyquote.com/authors/kate-winslet-quotes' },
  { slug: 'halle-berry', pagina: 'https://www.brainyquote.com/authors/halle-berry-quotes' },
  { slug: 'charlize-theron', pagina: 'https://www.brainyquote.com/authors/charlize-theron-quotes' },
  { slug: 'jodie-foster', pagina: 'https://www.brainyquote.com/authors/jodie-foster-quotes' },
  { slug: 'whoopi-goldberg', pagina: 'https://www.brainyquote.com/authors/whoopi-goldberg-quotes' },
  { slug: 'jane-fonda', pagina: 'https://www.brainyquote.com/authors/jane-fonda-quotes' },
  { slug: 'dustin-hoffman', pagina: 'https://www.brainyquote.com/authors/dustin-hoffman-quotes' },
  { slug: 'michael-caine', pagina: 'https://www.brainyquote.com/authors/michael-caine-quotes' },
  { slug: 'patrick-stewart', pagina: 'https://www.brainyquote.com/authors/patrick-stewart-quotes' },
  { slug: 'samuel-l-jackson', pagina: 'https://www.brainyquote.com/authors/samuel-l-jackson-quotes' },
  { slug: 'robert-downey-jr', pagina: 'https://www.brainyquote.com/authors/robert-downey-jr-quotes' },
  { slug: 'matt-damon', pagina: 'https://www.brainyquote.com/authors/matt-damon-quotes' },
  { slug: 'george-lucas', pagina: 'https://www.brainyquote.com/authors/george-lucas-quotes' },
  { slug: 'martin-scorsese', pagina: 'https://www.brainyquote.com/authors/martin-scorsese-quotes' },
  { slug: 'trevor-noah', pagina: 'https://www.brainyquote.com/authors/trevor-noah-quotes' },
  { slug: 'john-oliver', pagina: 'https://www.brainyquote.com/authors/john-oliver-quotes' },
  { slug: 'ricky-gervais', pagina: 'https://www.brainyquote.com/authors/ricky-gervais-quotes' },
  { slug: 'lin-manuel-miranda', pagina: 'https://www.brainyquote.com/authors/lin-manuel-miranda-quotes' },
  { slug: 'emma-stone', pagina: 'https://www.brainyquote.com/authors/emma-stone-quotes' },
  { slug: 'jennifer-lawrence', pagina: 'https://www.brainyquote.com/authors/jennifer-lawrence-quotes' },
  { slug: 'anne-hathaway', pagina: 'https://www.brainyquote.com/authors/anne-hathaway-quotes' },
  { slug: 'cate-blanchett', pagina: 'https://www.brainyquote.com/authors/cate-blanchett-quotes' },
  { slug: 'helen-mirren', pagina: 'https://www.brainyquote.com/authors/helen-mirren-quotes' },
  { slug: 'judi-dench', pagina: 'https://www.brainyquote.com/authors/judi-dench-quotes' },
  { slug: 'emma-thompson', pagina: 'https://www.brainyquote.com/authors/emma-thompson-quotes' },
  { slug: 'tilda-swinton', pagina: 'https://www.brainyquote.com/authors/tilda-swinton-quotes' },
  { slug: 'hugh-grant', pagina: 'https://www.brainyquote.com/authors/hugh-grant-quotes' },
  { slug: 'colin-firth', pagina: 'https://www.brainyquote.com/authors/colin-firth-quotes' },
  { slug: 'benedict-cumberbatch', pagina: 'https://www.brainyquote.com/authors/benedict-cumberbatch-quotes' },
  { slug: 'tom-hiddleston', pagina: 'https://www.brainyquote.com/authors/tom-hiddleston-quotes' },
  { slug: 'daniel-radcliffe', pagina: 'https://www.brainyquote.com/authors/daniel-radcliffe-quotes' },
  { slug: 'idris-elba', pagina: 'https://www.brainyquote.com/authors/idris-elba-quotes' },
  { slug: 'chadwick-boseman', pagina: 'https://www.brainyquote.com/authors/chadwick-boseman-quotes' },
  { slug: 'zendaya', pagina: 'https://www.brainyquote.com/authors/zendaya-quotes' },
  { slug: 'margot-robbie', pagina: 'https://www.brainyquote.com/authors/margot-robbie-quotes' },
  { slug: 'chris-hemsworth', pagina: 'https://www.brainyquote.com/authors/chris-hemsworth-quotes' },
  { slug: 'liam-neeson', pagina: 'https://www.brainyquote.com/authors/liam-neeson-quotes' },
  { slug: 'russell-crowe', pagina: 'https://www.brainyquote.com/authors/russell-crowe-quotes' },
  { slug: 'hugh-laurie', pagina: 'https://www.brainyquote.com/authors/hugh-laurie-quotes' },
  { slug: 'bryan-cranston', pagina: 'https://www.brainyquote.com/authors/bryan-cranston-quotes' },
  { slug: 'steve-carell', pagina: 'https://www.brainyquote.com/authors/steve-carell-quotes' },
  { slug: 'paul-rudd', pagina: 'https://www.brainyquote.com/authors/paul-rudd-quotes' },
  { slug: 'jack-black', pagina: 'https://www.brainyquote.com/authors/jack-black-quotes' },
  { slug: 'ben-stiller', pagina: 'https://www.brainyquote.com/authors/ben-stiller-quotes' },
  { slug: 'drew-barrymore', pagina: 'https://www.brainyquote.com/authors/drew-barrymore-quotes' },
  { slug: 'gwyneth-paltrow', pagina: 'https://www.brainyquote.com/authors/gwyneth-paltrow-quotes' },
  { slug: 'diane-keaton', pagina: 'https://www.brainyquote.com/authors/diane-keaton-quotes' },
  { slug: 'reese-witherspoon', pagina: 'https://www.brainyquote.com/authors/reese-witherspoon-quotes' },
  { slug: 'ian-mckellen', pagina: 'https://www.brainyquote.com/authors/ian-mckellen-quotes' },
  { slug: 'christopher-nolan', pagina: 'https://www.brainyquote.com/authors/christopher-nolan-quotes' },
  { slug: 'ryan-reynolds', pagina: 'https://www.brainyquote.com/authors/ryan-reynolds-quotes' },
  { slug: 'chris-pratt', pagina: 'https://www.brainyquote.com/authors/chris-pratt-quotes' },
  { slug: 'mark-ruffalo', pagina: 'https://www.brainyquote.com/authors/mark-ruffalo-quotes' },
  { slug: 'jake-gyllenhaal', pagina: 'https://www.brainyquote.com/authors/jake-gyllenhaal-quotes' },
  { slug: 'ewan-mcgregor', pagina: 'https://www.brainyquote.com/authors/ewan-mcgregor-quotes' },
  { slug: 'kevin-costner', pagina: 'https://www.brainyquote.com/authors/kevin-costner-quotes' },
  { slug: 'michael-j-fox', pagina: 'https://www.brainyquote.com/authors/michael-j-fox-quotes' },
  { slug: 'jamie-foxx', pagina: 'https://www.brainyquote.com/authors/jamie-foxx-quotes' },
  { slug: 'ethan-hawke', pagina: 'https://www.brainyquote.com/authors/ethan-hawke-quotes' },
  { slug: 'joaquin-phoenix', pagina: 'https://www.brainyquote.com/authors/joaquin-phoenix-quotes' },
  { slug: 'viggo-mortensen', pagina: 'https://www.brainyquote.com/authors/viggo-mortensen-quotes' },
  { slug: 'christian-bale', pagina: 'https://www.brainyquote.com/authors/christian-bale-quotes' },
  { slug: 'benicio-del-toro', pagina: 'https://www.brainyquote.com/authors/benicio-del-toro-quotes' },
  { slug: 'lupita-nyong-o', pagina: 'https://www.brainyquote.com/authors/lupita-nyongo-quotes' },
  { slug: 'octavia-spencer', pagina: 'https://www.brainyquote.com/authors/octavia-spencer-quotes' },
  { slug: 'mila-kunis', pagina: 'https://www.brainyquote.com/authors/mila-kunis-quotes' },
  { slug: 'jessica-chastain', pagina: 'https://www.brainyquote.com/authors/jessica-chastain-quotes' },
  { slug: 'amy-adams', pagina: 'https://www.brainyquote.com/authors/amy-adams-quotes' },
  { slug: 'stephen-fry', pagina: 'https://www.brainyquote.com/authors/stephen-fry-quotes' },
  { slug: 'bill-bryson', pagina: 'https://www.brainyquote.com/authors/bill-bryson-quotes' },
  { slug: 'james-clear', pagina: 'https://www.brainyquote.com/authors/james-clear-quotes' },
  { slug: 'mark-manson', pagina: 'https://www.brainyquote.com/authors/mark-manson-quotes' },
  { slug: 'cal-newport', pagina: 'https://www.brainyquote.com/authors/cal-newport-quotes' },
  { slug: 'michael-pollan', pagina: 'https://www.brainyquote.com/authors/michael-pollan-quotes' },
  { slug: 'rebecca-solnit', pagina: 'https://www.brainyquote.com/authors/rebecca-solnit-quotes' },
  { slug: 'wendell-berry', pagina: 'https://www.brainyquote.com/authors/wendell-berry-quotes' },
  { slug: 'nicholas-sparks', pagina: 'https://www.brainyquote.com/authors/nicholas-sparks-quotes' },
  { slug: 'jonathan-franzen', pagina: 'https://www.brainyquote.com/authors/jonathan-franzen-quotes' },
  { slug: 'ta-nehisi-coates', pagina: 'https://www.brainyquote.com/authors/ta-nehisi-coates-quotes' },
  { slug: 'roxane-gay', pagina: 'https://www.brainyquote.com/authors/roxane-gay-quotes' },
  { slug: 'bell-hooks', pagina: 'https://www.brainyquote.com/authors/bell-hooks-quotes' },
  { slug: 'cornel-west', pagina: 'https://www.brainyquote.com/authors/cornel-west-quotes' },
  { slug: 'esther-perel', pagina: 'https://www.brainyquote.com/authors/esther-perel-quotes' },
  { slug: 'gabor-mate', pagina: 'https://www.brainyquote.com/authors/gabor-mate-quotes' },
  { slug: 'mel-robbins', pagina: 'https://www.brainyquote.com/authors/mel-robbins-quotes' },
  { slug: 'glennon-doyle', pagina: 'https://www.brainyquote.com/authors/glennon-doyle-quotes' },
  { slug: 'pau-gasol', pagina: 'https://www.brainyquote.com/authors/pau-gasol-quotes' },
  { slug: 'fernando-alonso', pagina: 'https://www.brainyquote.com/authors/fernando-alonso-quotes' },
  { slug: 'andres-iniesta', pagina: 'https://www.brainyquote.com/authors/andres-iniesta-quotes' },
  { slug: 'manu-ginobili', pagina: 'https://www.brainyquote.com/authors/manu-ginobili-quotes' },
  { slug: 'jensen-huang', pagina: 'https://www.brainyquote.com/authors/jensen-huang-quotes' },
  { slug: 'reid-hoffman', pagina: 'https://www.brainyquote.com/authors/reid-hoffman-quotes' },
  { slug: 'daniel-pink', pagina: 'https://www.brainyquote.com/authors/daniel-h-pink-quotes' },
  { slug: 'jay-shetty', pagina: 'https://www.brainyquote.com/authors/jay-shetty-quotes' },
  { slug: 'javier-cercas', pagina: 'https://www.brainyquote.com/authors/javier-cercas-quotes' },
  { slug: 'eduardo-mendoza', pagina: 'https://www.brainyquote.com/authors/eduardo-mendoza-quotes' },
  { slug: 'almudena-grandes', pagina: 'https://www.brainyquote.com/authors/almudena-grandes-quotes' },
  { slug: 'juan-villoro', pagina: 'https://www.brainyquote.com/authors/juan-villoro-quotes' },
  { slug: 'alicia-keys', pagina: 'https://www.brainyquote.com/authors/alicia-keys-quotes' },
  { slug: 'angela-bassett', pagina: 'https://www.brainyquote.com/authors/angela-bassett-quotes' },
  { slug: 'ariana-grande', pagina: 'https://www.brainyquote.com/authors/ariana-grande-quotes' },
  { slug: 'billie-eilish', pagina: 'https://www.brainyquote.com/authors/billie-eilish-quotes' },
  { slug: 'bruno-mars', pagina: 'https://www.brainyquote.com/authors/bruno-mars-quotes' },
  { slug: 'chris-evans', pagina: 'https://www.brainyquote.com/authors/chris-evans-quotes' },
  { slug: 'eminem', pagina: 'https://www.brainyquote.com/authors/eminem-quotes' },
  { slug: 'garth-brooks', pagina: 'https://www.brainyquote.com/authors/garth-brooks-quotes' },
  { slug: 'gordon-ramsay', pagina: 'https://www.brainyquote.com/authors/gordon-ramsay-quotes' },
  { slug: 'jada-pinkett-smith', pagina: 'https://www.brainyquote.com/authors/jada-pinkett-smith-quotes' },
  { slug: 'jamie-oliver', pagina: 'https://www.brainyquote.com/authors/jamie-oliver-quotes' },
  { slug: 'jay-z', pagina: 'https://www.brainyquote.com/authors/jay-z-quotes' },
  { slug: 'john-legend', pagina: 'https://www.brainyquote.com/authors/john-legend-quotes' },
  { slug: 'justin-bieber', pagina: 'https://www.brainyquote.com/authors/justin-bieber-quotes' },
  { slug: 'keith-urban', pagina: 'https://www.brainyquote.com/authors/keith-urban-quotes' },
  { slug: 'pharrell-williams', pagina: 'https://www.brainyquote.com/authors/pharrell-williams-quotes' },
  { slug: 'rick-riordan', pagina: 'https://www.brainyquote.com/authors/rick-riordan-quotes' },
  { slug: 'rihanna', pagina: 'https://www.brainyquote.com/authors/rihanna-quotes' },
  { slug: 'selena-gomez', pagina: 'https://www.brainyquote.com/authors/selena-gomez-quotes' },
  { slug: 'snoop-dogg', pagina: 'https://www.brainyquote.com/authors/snoop-dogg-quotes' },
  { slug: 'dale-carnegie', pagina: 'https://www.brainyquote.com/authors/dale-carnegie-quotes' },
  { slug: 'marie-kondo', pagina: 'https://www.brainyquote.com/authors/marie-kondo-quotes' },
  { slug: 'amanda-gorman', pagina: 'https://www.brainyquote.com/authors/amanda-gorman-quotes' },
  { slug: 'rupi-kaur', pagina: 'https://www.brainyquote.com/authors/rupi-kaur-quotes' },
  { slug: 'cheryl-strayed', pagina: 'https://www.brainyquote.com/authors/cheryl-strayed-quotes' },
  { slug: 'ocean-vuong', pagina: 'https://www.brainyquote.com/authors/ocean-vuong-quotes' },
  { slug: 'alejandro-jodorowsky', pagina: 'https://www.brainyquote.com/authors/alejandro-jodorowsky-quotes' },
  { slug: 'andrea-bocelli', pagina: 'https://www.brainyquote.com/authors/andrea-bocelli-quotes' },
  { slug: 'luciano-pavarotti', pagina: 'https://www.brainyquote.com/authors/luciano-pavarotti-quotes' },
  { slug: 'jose-carreras', pagina: 'https://www.brainyquote.com/authors/jose-carreras-quotes' },
  { slug: 'julieta-venegas', pagina: 'https://www.brainyquote.com/authors/julieta-venegas-quotes' },
  { slug: 'marcelo-bielsa', pagina: 'https://www.brainyquote.com/authors/marcelo-bielsa-quotes' },
  { slug: 'vicente-del-bosque', pagina: 'https://www.brainyquote.com/authors/vicente-del-bosque-quotes' },
  { slug: 'jorge-valdano', pagina: 'https://www.brainyquote.com/authors/jorge-valdano-quotes' },
  { slug: 'marc-marquez', pagina: 'https://www.brainyquote.com/authors/marc-marquez-quotes' },
  { slug: 'carolina-marin', pagina: 'https://www.brainyquote.com/authors/carolina-marin-quotes' },
  { slug: 'michelle-pfeiffer', pagina: 'https://www.brainyquote.com/authors/michelle-pfeiffer-quotes' },
  { slug: 'sharon-stone', pagina: 'https://www.brainyquote.com/authors/sharon-stone-quotes' },
  { slug: 'sigourney-weaver', pagina: 'https://www.brainyquote.com/authors/sigourney-weaver-quotes' },
  { slug: 'susan-sarandon', pagina: 'https://www.brainyquote.com/authors/susan-sarandon-quotes' },
  { slug: 'shirley-maclaine', pagina: 'https://www.brainyquote.com/authors/shirley-maclaine-quotes' },
  { slug: 'sally-field', pagina: 'https://www.brainyquote.com/authors/sally-field-quotes' },
  { slug: 'goldie-hawn', pagina: 'https://www.brainyquote.com/authors/goldie-hawn-quotes' },
  { slug: 'maggie-smith', pagina: 'https://www.brainyquote.com/authors/maggie-smith-quotes' },
  { slug: 'jude-law', pagina: 'https://www.brainyquote.com/authors/jude-law-quotes' },
  { slug: 'pierce-brosnan', pagina: 'https://www.brainyquote.com/authors/pierce-brosnan-quotes' },
  { slug: 'daniel-craig', pagina: 'https://www.brainyquote.com/authors/daniel-craig-quotes' },
  { slug: 'matthew-perry', pagina: 'https://www.brainyquote.com/authors/matthew-perry-quotes' },
  { slug: 'mindy-kaling', pagina: 'https://www.brainyquote.com/authors/mindy-kaling-quotes' },
  { slug: 'john-krasinski', pagina: 'https://www.brainyquote.com/authors/john-krasinski-quotes' },
  { slug: 'andrew-garfield', pagina: 'https://www.brainyquote.com/authors/andrew-garfield-quotes' },
  { slug: 'seth-rogen', pagina: 'https://www.brainyquote.com/authors/seth-rogen-quotes' },
  { slug: 'colson-whitehead', pagina: 'https://www.brainyquote.com/authors/colson-whitehead-quotes' },
  { slug: 'jonathan-safran-foer', pagina: 'https://www.brainyquote.com/authors/jonathan-safran-foer-quotes' },
  { slug: 'michael-crichton', pagina: 'https://www.brainyquote.com/authors/michael-crichton-quotes' },
  { slug: 'dean-koontz', pagina: 'https://www.brainyquote.com/authors/dean-koontz-quotes' },
  { slug: 'james-patterson', pagina: 'https://www.brainyquote.com/authors/james-patterson-quotes' },
  { slug: 'paul-auster', pagina: 'https://www.brainyquote.com/authors/paul-auster-quotes' },
  { slug: 'philip-pullman', pagina: 'https://www.brainyquote.com/authors/philip-pullman-quotes' },
  { slug: 'suzanne-collins', pagina: 'https://www.brainyquote.com/authors/suzanne-collins-quotes' },
  { slug: 'hilary-mantel', pagina: 'https://www.brainyquote.com/authors/hilary-mantel-quotes' },
  { slug: 'julian-barnes', pagina: 'https://www.brainyquote.com/authors/julian-barnes-quotes' },
  { slug: 'martin-amis', pagina: 'https://www.brainyquote.com/authors/martin-amis-quotes' },
  { slug: 'jeanette-winterson', pagina: 'https://www.brainyquote.com/authors/jeanette-winterson-quotes' },
  { slug: 'don-delillo', pagina: 'https://www.brainyquote.com/authors/don-delillo-quotes' },
  { slug: 'anne-rice', pagina: 'https://www.brainyquote.com/authors/anne-rice-quotes' },
  { slug: 'joyce-carol-oates', pagina: 'https://www.brainyquote.com/authors/joyce-carol-oates-quotes' },
  { slug: 'lois-lowry', pagina: 'https://www.brainyquote.com/authors/lois-lowry-quotes' },
  { slug: 'kate-dicamillo', pagina: 'https://www.brainyquote.com/authors/kate-dicamillo-quotes' },
  { slug: 'frank-mccourt', pagina: 'https://www.brainyquote.com/authors/frank-mccourt-quotes' },
  { slug: 'v-s-naipaul', pagina: 'https://www.brainyquote.com/authors/v-s-naipaul-quotes' },
  { slug: 'seamus-heaney', pagina: 'https://www.brainyquote.com/authors/seamus-heaney-quotes' },
  { slug: 'derek-walcott', pagina: 'https://www.brainyquote.com/authors/derek-walcott-quotes' },
  { slug: 'nikki-giovanni', pagina: 'https://www.brainyquote.com/authors/nikki-giovanni-quotes' },
  { slug: 'rita-dove', pagina: 'https://www.brainyquote.com/authors/rita-dove-quotes' },
  { slug: 'billy-collins', pagina: 'https://www.brainyquote.com/authors/billy-collins-quotes' },
  { slug: 'louise-erdrich', pagina: 'https://www.brainyquote.com/authors/louise-erdrich-quotes' },
  { slug: 'erica-jong', pagina: 'https://www.brainyquote.com/authors/erica-jong-quotes' },
  { slug: 'robert-greene', pagina: 'https://www.brainyquote.com/authors/robert-greene-quotes' },
  { slug: 'susan-cain', pagina: 'https://www.brainyquote.com/authors/susan-cain-quotes' },
  { slug: 'jim-collins', pagina: 'https://www.brainyquote.com/authors/jim-collins-quotes' },
  { slug: 'clayton-christensen', pagina: 'https://www.brainyquote.com/authors/clayton-m-christensen-quotes' },
  { slug: 'daniel-dennett', pagina: 'https://www.brainyquote.com/authors/daniel-dennett-quotes' },
  { slug: 'jared-diamond', pagina: 'https://www.brainyquote.com/authors/jared-diamond-quotes' },
  { slug: 'michael-sandel', pagina: 'https://www.brainyquote.com/authors/michael-sandel-quotes' },
  { slug: 'martha-nussbaum', pagina: 'https://www.brainyquote.com/authors/martha-nussbaum-quotes' },
  { slug: 'amartya-sen', pagina: 'https://www.brainyquote.com/authors/amartya-sen-quotes' },
  { slug: 'muhammad-yunus', pagina: 'https://www.brainyquote.com/authors/muhammad-yunus-quotes' },
  { slug: 'naomi-klein', pagina: 'https://www.brainyquote.com/authors/naomi-klein-quotes' },
  { slug: 'sylvia-earle', pagina: 'https://www.brainyquote.com/authors/sylvia-earle-quotes' },
  { slug: 'chris-hadfield', pagina: 'https://www.brainyquote.com/authors/chris-hadfield-quotes' },
  { slug: 'sting', pagina: 'https://www.brainyquote.com/authors/sting-quotes' },
  { slug: 'alanis-morissette', pagina: 'https://www.brainyquote.com/authors/alanis-morissette-quotes' },
  { slug: 'barbra-streisand', pagina: 'https://www.brainyquote.com/authors/barbra-streisand-quotes' },
  { slug: 'celine-dion', pagina: 'https://www.brainyquote.com/authors/celine-dion-quotes' },
  { slug: 'miley-cyrus', pagina: 'https://www.brainyquote.com/authors/miley-cyrus-quotes' },
  { slug: 'carole-king', pagina: 'https://www.brainyquote.com/authors/carole-king-quotes' },
  { slug: 'bjork', pagina: 'https://www.brainyquote.com/authors/bjork-quotes' },
  { slug: 'lewis-hamilton', pagina: 'https://www.brainyquote.com/authors/lewis-hamilton-quotes' },
  { slug: 'jose-mourinho', pagina: 'https://www.brainyquote.com/authors/jose-mourinho-quotes' },
  { slug: 'jurgen-klopp', pagina: 'https://www.brainyquote.com/authors/jurgen-klopp-quotes' },
  { slug: 'johan-cruyff', pagina: 'https://www.brainyquote.com/authors/johan-cruyff-quotes' },
  { slug: 'stephen-curry', pagina: 'https://www.brainyquote.com/authors/stephen-curry-quotes' },
  { slug: 'venus-williams', pagina: 'https://www.brainyquote.com/authors/venus-williams-quotes' },
  { slug: 'eric-hoffer', pagina: 'https://www.brainyquote.com/authors/eric-hoffer-quotes' },
  { slug: 'robert-fulghum', pagina: 'https://www.brainyquote.com/authors/robert-fulghum-quotes' },
  { slug: 'annie-dillard', pagina: 'https://www.brainyquote.com/authors/annie-dillard-quotes' },
  { slug: 'flannery-oconnor', pagina: 'https://www.brainyquote.com/authors/flannery-oconnor-quotes' },
  { slug: 'eudora-welty', pagina: 'https://www.brainyquote.com/authors/eudora-welty-quotes' },
  { slug: 'edward-abbey', pagina: 'https://www.brainyquote.com/authors/edward-abbey-quotes' },
  { slug: 'wallace-stegner', pagina: 'https://www.brainyquote.com/authors/wallace-stegner-quotes' },
  { slug: 'barry-lopez', pagina: 'https://www.brainyquote.com/authors/barry-lopez-quotes' },
  { slug: 'terry-tempest-williams', pagina: 'https://www.brainyquote.com/authors/terry-tempest-williams-quotes' },
  { slug: 'robin-wall-kimmerer', pagina: 'https://www.brainyquote.com/authors/robin-wall-kimmerer-quotes' },
  { slug: 'jane-jacobs', pagina: 'https://www.brainyquote.com/authors/jane-jacobs-quotes' },
  { slug: 'betty-friedan', pagina: 'https://www.brainyquote.com/authors/betty-friedan-quotes' },
  { slug: 'howard-zinn', pagina: 'https://www.brainyquote.com/authors/howard-zinn-quotes' },
  { slug: 'abraham-joshua-heschel', pagina: 'https://www.brainyquote.com/authors/abraham-joshua-heschel-quotes' },
  { slug: 'howard-thurman', pagina: 'https://www.brainyquote.com/authors/howard-thurman-quotes' },
  { slug: 'harold-kushner', pagina: 'https://www.brainyquote.com/authors/harold-kushner-quotes' },
  { slug: 'frederick-buechner', pagina: 'https://www.brainyquote.com/authors/frederick-buechner-quotes' },
  { slug: 'parker-j-palmer', pagina: 'https://www.brainyquote.com/authors/parker-palmer-quotes' },
  { slug: 'krista-tippett', pagina: 'https://www.brainyquote.com/authors/krista-tippett-quotes' },
  { slug: 'karen-armstrong', pagina: 'https://www.brainyquote.com/authors/karen-armstrong-quotes' },
  { slug: 'sharon-salzberg', pagina: 'https://www.brainyquote.com/authors/sharon-salzberg-quotes' },
  { slug: 'jon-kabat-zinn', pagina: 'https://www.brainyquote.com/authors/jon-kabat-zinn-quotes' },
  { slug: 'pico-iyer', pagina: 'https://www.brainyquote.com/authors/pico-iyer-quotes' },
  { slug: 'anna-quindlen', pagina: 'https://www.brainyquote.com/authors/anna-quindlen-quotes' },
  { slug: 'marilynne-robinson', pagina: 'https://www.brainyquote.com/authors/marilynne-robinson-quotes' },
  { slug: 'ann-patchett', pagina: 'https://www.brainyquote.com/authors/ann-patchett-quotes' },
  { slug: 'loren-eiseley', pagina: 'https://www.brainyquote.com/authors/loren-eiseley-quotes' },
  { slug: 'neil-postman', pagina: 'https://www.brainyquote.com/authors/neil-postman-quotes' },
  { slug: 'e-f-schumacher', pagina: 'https://www.brainyquote.com/authors/e-f-schumacher-quotes' },
  { slug: 'ivan-illich', pagina: 'https://www.brainyquote.com/authors/ivan-illich-quotes' },
  { slug: 'edward-said', pagina: 'https://www.brainyquote.com/authors/edward-said-quotes' },
  { slug: 'zygmunt-bauman', pagina: 'https://www.brainyquote.com/authors/zygmunt-bauman-quotes' },
  { slug: 'camille-paglia', pagina: 'https://www.brainyquote.com/authors/camille-paglia-quotes' },
  { slug: 'isaiah-berlin', pagina: 'https://www.brainyquote.com/authors/isaiah-berlin-quotes' },
  { slug: 'john-rawls', pagina: 'https://www.brainyquote.com/authors/john-rawls-quotes' },
  { slug: 'peter-singer', pagina: 'https://www.brainyquote.com/authors/peter-singer-quotes' },
  { slug: 'barbara-tuchman', pagina: 'https://www.brainyquote.com/authors/barbara-tuchman-quotes' },
  { slug: 'david-mccullough', pagina: 'https://www.brainyquote.com/authors/david-mccullough-quotes' },
  { slug: 'doris-kearns-goodwin', pagina: 'https://www.brainyquote.com/authors/doris-kearns-goodwin-quotes' },
  { slug: 'samuel-beckett', pagina: 'https://www.brainyquote.com/authors/samuel-beckett-quotes' },
  { slug: 'harold-pinter', pagina: 'https://www.brainyquote.com/authors/harold-pinter-quotes' },
  { slug: 'tom-stoppard', pagina: 'https://www.brainyquote.com/authors/tom-stoppard-quotes' },
  { slug: 'david-mamet', pagina: 'https://www.brainyquote.com/authors/david-mamet-quotes' },
  { slug: 'anthony-burgess', pagina: 'https://www.brainyquote.com/authors/anthony-burgess-quotes' },
  { slug: 'j-m-coetzee', pagina: 'https://www.brainyquote.com/authors/j-m-coetzee-quotes' },
  { slug: 'isaac-bashevis-singer', pagina: 'https://www.brainyquote.com/authors/isaac-bashevis-singer-quotes' },
  { slug: 'robertson-davies', pagina: 'https://www.brainyquote.com/authors/robertson-davies-quotes' },
  { slug: 'frank-herbert', pagina: 'https://www.brainyquote.com/authors/frank-herbert-quotes' },
  { slug: 'robert-a-heinlein', pagina: 'https://www.brainyquote.com/authors/robert-a-heinlein-quotes' },
  { slug: 'edward-r-murrow', pagina: 'https://www.brainyquote.com/authors/edward-r-murrow-quotes' },
  { slug: 'shirley-chisholm', pagina: 'https://www.brainyquote.com/authors/shirley-chisholm-quotes' },
  { slug: 'barbara-jordan', pagina: 'https://www.brainyquote.com/authors/barbara-jordan-quotes' },
  { slug: 'alice-munro', pagina: 'https://www.brainyquote.com/authors/alice-munro-quotes' },
  { slug: 'anne-sexton', pagina: 'https://www.brainyquote.com/authors/anne-sexton-quotes' },
  { slug: 'adrienne-rich', pagina: 'https://www.brainyquote.com/authors/adrienne-rich-quotes' },
  { slug: 'barbara-ehrenreich', pagina: 'https://www.brainyquote.com/authors/barbara-ehrenreich-quotes' },
  { slug: 'bernard-malamud', pagina: 'https://www.brainyquote.com/authors/bernard-malamud-quotes' },
  { slug: 'carson-mccullers', pagina: 'https://www.brainyquote.com/authors/carson-mccullers-quotes' },
  { slug: 'david-sedaris', pagina: 'https://www.brainyquote.com/authors/david-sedaris-quotes' },
  { slug: 'david-brooks', pagina: 'https://www.brainyquote.com/authors/david-brooks-quotes' },
  { slug: 'dave-barry', pagina: 'https://www.brainyquote.com/authors/dave-barry-quotes' },
  { slug: 'daniel-boorstin', pagina: 'https://www.brainyquote.com/authors/daniel-j-boorstin-quotes' },
  { slug: 'edward-albee', pagina: 'https://www.brainyquote.com/authors/edward-albee-quotes' },
  { slug: 'e-l-doctorow', pagina: 'https://www.brainyquote.com/authors/e-l-doctorow-quotes' },
  { slug: 'e-m-forster', pagina: 'https://www.brainyquote.com/authors/e-m-forster-quotes' },
  { slug: 'evelyn-waugh', pagina: 'https://www.brainyquote.com/authors/evelyn-waugh-quotes' },
  { slug: 'frantz-fanon', pagina: 'https://www.brainyquote.com/authors/frantz-fanon-quotes' },
  { slug: 'gaston-bachelard', pagina: 'https://www.brainyquote.com/authors/gaston-bachelard-quotes' },
  { slug: 'gwendolyn-brooks', pagina: 'https://www.brainyquote.com/authors/gwendolyn-brooks-quotes' },
  { slug: 'herbert-marcuse', pagina: 'https://www.brainyquote.com/authors/herbert-marcuse-quotes' },
  { slug: 'james-hillman', pagina: 'https://www.brainyquote.com/authors/james-hillman-quotes' },
  { slug: 'john-berger', pagina: 'https://www.brainyquote.com/authors/john-berger-quotes' },
  { slug: 'john-cheever', pagina: 'https://www.brainyquote.com/authors/john-cheever-quotes' },
  { slug: 'john-cage', pagina: 'https://www.brainyquote.com/authors/john-cage-quotes' },
  { slug: 'john-irving', pagina: 'https://www.brainyquote.com/authors/john-irving-quotes' },
  { slug: 'lewis-mumford', pagina: 'https://www.brainyquote.com/authors/lewis-mumford-quotes' },
  { slug: 'lillian-hellman', pagina: 'https://www.brainyquote.com/authors/lillian-hellman-quotes' },
  { slug: 'marshall-rosenberg', pagina: 'https://www.brainyquote.com/authors/marshall-rosenberg-quotes' },
  { slug: 'p-g-wodehouse', pagina: 'https://www.brainyquote.com/authors/p-g-wodehouse-quotes' },
  { slug: 'rebecca-west', pagina: 'https://www.brainyquote.com/authors/rebecca-west-quotes' },
  { slug: 'richard-wright', pagina: 'https://www.brainyquote.com/authors/richard-wright-quotes' },
  { slug: 'richard-rorty', pagina: 'https://www.brainyquote.com/authors/richard-rorty-quotes' },
  { slug: 'robert-penn-warren', pagina: 'https://www.brainyquote.com/authors/robert-penn-warren-quotes' },
  { slug: 'robert-m-pirsig', pagina: 'https://www.brainyquote.com/authors/robert-m-pirsig-quotes' },
  { slug: 'w-somerset-maugham', pagina: 'https://www.brainyquote.com/authors/w-somerset-maugham-quotes' },
  { slug: 'studs-terkel', pagina: 'https://www.brainyquote.com/authors/studs-terkel-quotes' },
  { slug: 'saul-alinsky', pagina: 'https://www.brainyquote.com/authors/saul-alinsky-quotes' },
  { slug: 'theodor-adorno', pagina: 'https://www.brainyquote.com/authors/theodor-adorno-quotes' },
  { slug: 'thornton-wilder', pagina: 'https://www.brainyquote.com/authors/thornton-wilder-quotes' },
  { slug: 'william-zinsser', pagina: 'https://www.brainyquote.com/authors/william-zinsser-quotes' },
  { slug: 'william-styron', pagina: 'https://www.brainyquote.com/authors/william-styron-quotes' },
  { slug: 'william-golding', pagina: 'https://www.brainyquote.com/authors/william-golding-quotes' },
  { slug: 'siri-hustvedt', pagina: 'https://www.brainyquote.com/authors/siri-hustvedt-quotes' },
  { slug: 'jamaica-kincaid', pagina: 'https://www.brainyquote.com/authors/jamaica-kincaid-quotes' },
  { slug: 'edwidge-danticat', pagina: 'https://www.brainyquote.com/authors/edwidge-danticat-quotes' },
  { slug: 'jesmyn-ward', pagina: 'https://www.brainyquote.com/authors/jesmyn-ward-quotes' },
  { slug: 'thomas-kuhn', pagina: 'https://www.brainyquote.com/authors/thomas-kuhn-quotes' },
  { slug: 'lewis-thomas', pagina: 'https://www.brainyquote.com/authors/lewis-thomas-quotes' },
  { slug: 'steven-weinberg', pagina: 'https://www.brainyquote.com/authors/steven-weinberg-quotes' },
  { slug: 'carlo-rovelli', pagina: 'https://www.brainyquote.com/authors/carlo-rovelli-quotes' },
  { slug: 'siddhartha-mukherjee', pagina: 'https://www.brainyquote.com/authors/siddhartha-mukherjee-quotes' },
  { slug: 'robert-sapolsky', pagina: 'https://www.brainyquote.com/authors/robert-sapolsky-quotes' },
  { slug: 'dorothy-day', pagina: 'https://www.brainyquote.com/authors/dorothy-day-quotes' },
  { slug: 'elias-canetti', pagina: 'https://www.brainyquote.com/authors/elias-canetti-quotes' },
  { slug: 'jacques-derrida', pagina: 'https://www.brainyquote.com/authors/jacques-derrida-quotes' },
  { slug: 'gilles-deleuze', pagina: 'https://www.brainyquote.com/authors/gilles-deleuze-quotes' },
  { slug: 'jean-baudrillard', pagina: 'https://www.brainyquote.com/authors/jean-baudrillard-quotes' },
  { slug: 'paul-ricoeur', pagina: 'https://www.brainyquote.com/authors/paul-ricoeur-quotes' },
  { slug: 'emmanuel-levinas', pagina: 'https://www.brainyquote.com/authors/emmanuel-levinas-quotes' },
  { slug: 'jacques-ellul', pagina: 'https://www.brainyquote.com/authors/jacques-ellul-quotes' },
  { slug: 'eugene-ionesco', pagina: 'https://www.brainyquote.com/authors/eugene-ionesco-quotes' },
  { slug: 'jurgen-habermas', pagina: 'https://www.brainyquote.com/authors/jurgen-habermas-quotes' },
  { slug: 'byung-chul-han', pagina: 'https://www.brainyquote.com/authors/byung-chul-han-quotes' },
  { slug: 'slavoj-zizek', pagina: 'https://www.brainyquote.com/authors/slavoj-zizek-quotes' },
  { slug: 'judith-butler', pagina: 'https://www.brainyquote.com/authors/judith-butler-quotes' },
  { slug: 'philippa-foot', pagina: 'https://www.brainyquote.com/authors/philippa-foot-quotes' },
  { slug: 'mary-midgley', pagina: 'https://www.brainyquote.com/authors/mary-midgley-quotes' },
  { slug: 'bernard-williams', pagina: 'https://www.brainyquote.com/authors/bernard-williams-quotes' },
  { slug: 'kwame-anthony-appiah', pagina: 'https://www.brainyquote.com/authors/kwame-anthony-appiah-quotes' },
  { slug: 'adam-phillips', pagina: 'https://www.brainyquote.com/authors/adam-phillips-quotes' },
  { slug: 'alice-miller', pagina: 'https://www.brainyquote.com/authors/alice-miller-quotes' },
  { slug: 'irvin-d-yalom', pagina: 'https://www.brainyquote.com/authors/irvin-d-yalom-quotes' },
  { slug: 'richard-rohr', pagina: 'https://www.brainyquote.com/authors/richard-rohr-quotes' },
  { slug: 'joan-chittister', pagina: 'https://www.brainyquote.com/authors/joan-chittister-quotes' },
  { slug: 'barbara-brown-taylor', pagina: 'https://www.brainyquote.com/authors/barbara-brown-taylor-quotes' },
  { slug: 'kathleen-norris', pagina: 'https://www.brainyquote.com/authors/kathleen-norris-quotes' },
  { slug: 'germaine-greer', pagina: 'https://www.brainyquote.com/authors/germaine-greer-quotes' },
  { slug: 'kate-millett', pagina: 'https://www.brainyquote.com/authors/kate-millett-quotes' },
  { slug: 'muriel-spark', pagina: 'https://www.brainyquote.com/authors/muriel-spark-quotes' },
  { slug: 'penelope-fitzgerald', pagina: 'https://www.brainyquote.com/authors/penelope-fitzgerald-quotes' },
  { slug: 'a-s-byatt', pagina: 'https://www.brainyquote.com/authors/a-s-byatt-quotes' },
  { slug: 'ali-smith', pagina: 'https://www.brainyquote.com/authors/ali-smith-quotes' },
  { slug: 'iain-banks', pagina: 'https://www.brainyquote.com/authors/iain-banks-quotes' },
  { slug: 'bruce-chatwin', pagina: 'https://www.brainyquote.com/authors/bruce-chatwin-quotes' },
  { slug: 'jan-morris', pagina: 'https://www.brainyquote.com/authors/jan-morris-quotes' },
  { slug: 'tony-judt', pagina: 'https://www.brainyquote.com/authors/tony-judt-quotes' },
  { slug: 'simon-schama', pagina: 'https://www.brainyquote.com/authors/simon-schama-quotes' },
  { slug: 'john-banville', pagina: 'https://www.brainyquote.com/authors/john-banville-quotes' },
  { slug: 'edna-obrien', pagina: 'https://www.brainyquote.com/authors/edna-obrien-quotes' },
  { slug: 'william-trevor', pagina: 'https://www.brainyquote.com/authors/william-trevor-quotes' },
  { slug: 'colm-toibin', pagina: 'https://www.brainyquote.com/authors/colm-toibin-quotes' },
  { slug: 'anne-enright', pagina: 'https://www.brainyquote.com/authors/anne-enright-quotes' },
  { slug: 'raymond-carver', pagina: 'https://www.brainyquote.com/authors/raymond-carver-quotes' },
  { slug: 'tobias-wolff', pagina: 'https://www.brainyquote.com/authors/tobias-wolff-quotes' },
  { slug: 'lorrie-moore', pagina: 'https://www.brainyquote.com/authors/lorrie-moore-quotes' },
  { slug: 'richard-ford', pagina: 'https://www.brainyquote.com/authors/richard-ford-quotes' },
  { slug: 'anne-tyler', pagina: 'https://www.brainyquote.com/authors/anne-tyler-quotes' },
  { slug: 'elizabeth-strout', pagina: 'https://www.brainyquote.com/authors/elizabeth-strout-quotes' },
  { slug: 'shirley-jackson', pagina: 'https://www.brainyquote.com/authors/shirley-jackson-quotes' },
  { slug: 'katherine-anne-porter', pagina: 'https://www.brainyquote.com/authors/katherine-anne-porter-quotes' },
  { slug: 'tom-wolfe', pagina: 'https://www.brainyquote.com/authors/tom-wolfe-quotes' },
  { slug: 'thomas-pynchon', pagina: 'https://www.brainyquote.com/authors/thomas-pynchon-quotes' },
  { slug: 'august-wilson', pagina: 'https://www.brainyquote.com/authors/august-wilson-quotes' },
  { slug: 'lorraine-hansberry', pagina: 'https://www.brainyquote.com/authors/lorraine-hansberry-quotes' },
  { slug: 'toni-cade-bambara', pagina: 'https://www.brainyquote.com/authors/toni-cade-bambara-quotes' },
  { slug: 'joy-harjo', pagina: 'https://www.brainyquote.com/authors/joy-harjo-quotes' },
  { slug: 'leslie-marmon-silko', pagina: 'https://www.brainyquote.com/authors/leslie-marmon-silko-quotes' },
  { slug: 'n-scott-momaday', pagina: 'https://www.brainyquote.com/authors/n-scott-momaday-quotes' },
  { slug: 'maxine-hong-kingston', pagina: 'https://www.brainyquote.com/authors/maxine-hong-kingston-quotes' },
  { slug: 'julia-alvarez', pagina: 'https://www.brainyquote.com/authors/julia-alvarez-quotes' },
  { slug: 'anita-desai', pagina: 'https://www.brainyquote.com/authors/anita-desai-quotes' },
  { slug: 'r-k-narayan', pagina: 'https://www.brainyquote.com/authors/r-k-narayan-quotes' },
  { slug: 'azar-nafisi', pagina: 'https://www.brainyquote.com/authors/azar-nafisi-quotes' },
  { slug: 'ngugi-wa-thiongo', pagina: 'https://www.brainyquote.com/authors/ngugi-wa-thiongo-quotes' },
  { slug: 'joseph-brodsky', pagina: 'https://www.brainyquote.com/authors/joseph-brodsky-quotes' },
  { slug: 'jacqueline-woodson', pagina: 'https://www.brainyquote.com/authors/jacqueline-woodson-quotes' },
  { slug: 'katherine-paterson', pagina: 'https://www.brainyquote.com/authors/katherine-paterson-quotes' },
  { slug: 'carlos-monsivais', pagina: 'https://www.brainyquote.com/authors/carlos-monsivais-quotes' },
  { slug: 'jose-emilio-pacheco', pagina: 'https://www.brainyquote.com/authors/jose-emilio-pacheco-quotes' },
  { slug: 'antonio-munoz-molina', pagina: 'https://www.brainyquote.com/authors/antonio-munoz-molina-quotes' },
  { slug: 'carmen-martin-gaite', pagina: 'https://www.brainyquote.com/authors/carmen-martin-gaite-quotes' },
  { slug: 'leila-guerriero', pagina: 'https://www.brainyquote.com/authors/leila-guerriero-quotes' },
  { slug: 'samanta-schweblin', pagina: 'https://www.brainyquote.com/authors/samanta-schweblin-quotes' },
  { slug: 'leonardo-padura', pagina: 'https://www.brainyquote.com/authors/leonardo-padura-quotes' },
  { slug: 'louise-gluck', pagina: 'https://www.brainyquote.com/authors/louise-gluck-quotes' },
  { slug: 'robert-bly', pagina: 'https://www.brainyquote.com/authors/robert-bly-quotes' },
  { slug: 'donald-hall', pagina: 'https://www.brainyquote.com/authors/donald-hall-quotes' },
  { slug: 'stanley-kunitz', pagina: 'https://www.brainyquote.com/authors/stanley-kunitz-quotes' },
  { slug: 'gary-snyder', pagina: 'https://www.brainyquote.com/authors/gary-snyder-quotes' },
  { slug: 'w-s-merwin', pagina: 'https://www.brainyquote.com/authors/w-s-merwin-quotes' },
  { slug: 'hans-georg-gadamer', pagina: 'https://www.brainyquote.com/authors/hans-georg-gadamer-quotes' },
  { slug: 'max-horkheimer', pagina: 'https://www.brainyquote.com/authors/max-horkheimer-quotes' },
  { slug: 'peter-sloterdijk', pagina: 'https://www.brainyquote.com/authors/peter-sloterdijk-quotes' },
  { slug: 'hans-jonas', pagina: 'https://www.brainyquote.com/authors/hans-jonas-quotes' },
  { slug: 'max-frisch', pagina: 'https://www.brainyquote.com/authors/max-frisch-quotes' },
  { slug: 'christa-wolf', pagina: 'https://www.brainyquote.com/authors/christa-wolf-quotes' },
  { slug: 'w-g-sebald', pagina: 'https://www.brainyquote.com/authors/w-g-sebald-quotes' },
  { slug: 'peter-handke', pagina: 'https://www.brainyquote.com/authors/peter-handke-quotes' },
  { slug: 'erich-kastner', pagina: 'https://www.brainyquote.com/authors/erich-kastner-quotes' },
  { slug: 'gabriel-marcel', pagina: 'https://www.brainyquote.com/authors/gabriel-marcel-quotes' },
  { slug: 'jacques-maritain', pagina: 'https://www.brainyquote.com/authors/jacques-maritain-quotes' },
  { slug: 'vladimir-jankelevitch', pagina: 'https://www.brainyquote.com/authors/vladimir-jankelevitch-quotes' },
  { slug: 'rene-girard', pagina: 'https://www.brainyquote.com/authors/rene-girard-quotes' },
  { slug: 'edgar-morin', pagina: 'https://www.brainyquote.com/authors/edgar-morin-quotes' },
  { slug: 'michel-serres', pagina: 'https://www.brainyquote.com/authors/michel-serres-quotes' },
  { slug: 'tzvetan-todorov', pagina: 'https://www.brainyquote.com/authors/tzvetan-todorov-quotes' },
  { slug: 'julia-kristeva', pagina: 'https://www.brainyquote.com/authors/julia-kristeva-quotes' },
  { slug: 'helene-cixous', pagina: 'https://www.brainyquote.com/authors/helene-cixous-quotes' },
  { slug: 'alain-badiou', pagina: 'https://www.brainyquote.com/authors/alain-badiou-quotes' },
  { slug: 'andre-comte-sponville', pagina: 'https://www.brainyquote.com/authors/andre-comte-sponville-quotes' },
  { slug: 'raymond-aron', pagina: 'https://www.brainyquote.com/authors/raymond-aron-quotes' },
  { slug: 'pierre-bourdieu', pagina: 'https://www.brainyquote.com/authors/pierre-bourdieu-quotes' },
  { slug: 'guy-debord', pagina: 'https://www.brainyquote.com/authors/guy-debord-quotes' },
  { slug: 'aime-cesaire', pagina: 'https://www.brainyquote.com/authors/aime-cesaire-quotes' },
  { slug: 'norberto-bobbio', pagina: 'https://www.brainyquote.com/authors/norberto-bobbio-quotes' },
  { slug: 'giorgio-agamben', pagina: 'https://www.brainyquote.com/authors/giorgio-agamben-quotes' },
  { slug: 'leonardo-sciascia', pagina: 'https://www.brainyquote.com/authors/leonardo-sciascia-quotes' },
  { slug: 'claudio-magris', pagina: 'https://www.brainyquote.com/authors/claudio-magris-quotes' },
  { slug: 'dacia-maraini', pagina: 'https://www.brainyquote.com/authors/dacia-maraini-quotes' },
  { slug: 'erri-de-luca', pagina: 'https://www.brainyquote.com/authors/erri-de-luca-quotes' },
  { slug: 'alberto-moravia', pagina: 'https://www.brainyquote.com/authors/alberto-moravia-quotes' },
  { slug: 'georges-perec', pagina: 'https://www.brainyquote.com/authors/georges-perec-quotes' },
  { slug: 'michel-tournier', pagina: 'https://www.brainyquote.com/authors/michel-tournier-quotes' },
  { slug: 'patrick-modiano', pagina: 'https://www.brainyquote.com/authors/patrick-modiano-quotes' },
  { slug: 'j-m-g-le-clezio', pagina: 'https://www.brainyquote.com/authors/j-m-g-le-clezio-quotes' },
  { slug: 'amin-maalouf', pagina: 'https://www.brainyquote.com/authors/amin-maalouf-quotes' },
  { slug: 'tahar-ben-jelloun', pagina: 'https://www.brainyquote.com/authors/tahar-ben-jelloun-quotes' },
  { slug: 'romain-gary', pagina: 'https://www.brainyquote.com/authors/romain-gary-quotes' },
  { slug: 'michel-houellebecq', pagina: 'https://www.brainyquote.com/authors/michel-houellebecq-quotes' },
  { slug: 'georges-simenon', pagina: 'https://www.brainyquote.com/authors/georges-simenon-quotes' },
  { slug: 'mia-couto', pagina: 'https://www.brainyquote.com/authors/mia-couto-quotes' },
  { slug: 'antonio-lobo-antunes', pagina: 'https://www.brainyquote.com/authors/antonio-lobo-antunes-quotes' },
  { slug: 'robert-nozick', pagina: 'https://www.brainyquote.com/authors/robert-nozick-quotes' },
  { slug: 'charles-taylor', pagina: 'https://www.brainyquote.com/authors/charles-taylor-quotes' },
  { slug: 'alasdair-macintyre', pagina: 'https://www.brainyquote.com/authors/alasdair-macintyre-quotes' },
  { slug: 'thomas-nagel', pagina: 'https://www.brainyquote.com/authors/thomas-nagel-quotes' },
  { slug: 'derek-parfit', pagina: 'https://www.brainyquote.com/authors/derek-parfit-quotes' },
  { slug: 'harry-frankfurt', pagina: 'https://www.brainyquote.com/authors/harry-frankfurt-quotes' },
  { slug: 'susan-neiman', pagina: 'https://www.brainyquote.com/authors/susan-neiman-quotes' },
  { slug: 'john-gray', pagina: 'https://www.brainyquote.com/authors/john-gray-quotes' },
  { slug: 'roger-scruton', pagina: 'https://www.brainyquote.com/authors/roger-scruton-quotes' },
  { slug: 'mary-warnock', pagina: 'https://www.brainyquote.com/authors/mary-warnock-quotes' },
  { slug: 'a-c-grayling', pagina: 'https://www.brainyquote.com/authors/a-c-grayling-quotes' },
  { slug: 'paul-feyerabend', pagina: 'https://www.brainyquote.com/authors/paul-feyerabend-quotes' },
  { slug: 'donna-haraway', pagina: 'https://www.brainyquote.com/authors/donna-haraway-quotes' },
  { slug: 'silvia-federici', pagina: 'https://www.brainyquote.com/authors/silvia-federici-quotes' },
  { slug: 'sara-ahmed', pagina: 'https://www.brainyquote.com/authors/sara-ahmed-quotes' },
  { slug: 'gloria-anzaldua', pagina: 'https://www.brainyquote.com/authors/gloria-anzaldua-quotes' },
  { slug: 'achille-mbembe', pagina: 'https://www.brainyquote.com/authors/achille-mbembe-quotes' },
  { slug: 'stuart-hall', pagina: 'https://www.brainyquote.com/authors/stuart-hall-quotes' },
  { slug: 'raymond-williams', pagina: 'https://www.brainyquote.com/authors/raymond-williams-quotes' },
  { slug: 'terry-eagleton', pagina: 'https://www.brainyquote.com/authors/terry-eagleton-quotes' },
  { slug: 'eric-hobsbawm', pagina: 'https://www.brainyquote.com/authors/eric-hobsbawm-quotes' },
  { slug: 'richard-sennett', pagina: 'https://www.brainyquote.com/authors/richard-sennett-quotes' },
  { slug: 'christopher-lasch', pagina: 'https://www.brainyquote.com/authors/christopher-lasch-quotes' },
  { slug: 'sherry-turkle', pagina: 'https://www.brainyquote.com/authors/sherry-turkle-quotes' },
  { slug: 'jaron-lanier', pagina: 'https://www.brainyquote.com/authors/jaron-lanier-quotes' },
  { slug: 'clifford-geertz', pagina: 'https://www.brainyquote.com/authors/clifford-geertz-quotes' },
  { slug: 'george-steiner', pagina: 'https://www.brainyquote.com/authors/george-steiner-quotes' },
  { slug: 'olivia-laing', pagina: 'https://www.brainyquote.com/authors/olivia-laing-quotes' },
  { slug: 'robert-macfarlane', pagina: 'https://www.brainyquote.com/authors/robert-macfarlane-quotes' },
  { slug: 'helen-macdonald', pagina: 'https://www.brainyquote.com/authors/helen-macdonald-quotes' },
  { slug: 'abdulrazak-gurnah', pagina: 'https://www.brainyquote.com/authors/abdulrazak-gurnah-quotes' },
  { slug: 'ben-okri', pagina: 'https://www.brainyquote.com/authors/ben-okri-quotes' },
  { slug: 'bernardine-evaristo', pagina: 'https://www.brainyquote.com/authors/bernardine-evaristo-quotes' },
  { slug: 'rachel-cusk', pagina: 'https://www.brainyquote.com/authors/rachel-cusk-quotes' },
  { slug: 'deborah-levy', pagina: 'https://www.brainyquote.com/authors/deborah-levy-quotes' },
  { slug: 'angela-carter', pagina: 'https://www.brainyquote.com/authors/angela-carter-quotes' },
  { slug: 'jose-lezama-lima', pagina: 'https://www.brainyquote.com/authors/jose-lezama-lima-quotes' },
  { slug: 'guillermo-cabrera-infante', pagina: 'https://www.brainyquote.com/authors/guillermo-cabrera-infante-quotes' },
  { slug: 'reinaldo-arenas', pagina: 'https://www.brainyquote.com/authors/reinaldo-arenas-quotes' },
  { slug: 'virgilio-pinera', pagina: 'https://www.brainyquote.com/authors/virgilio-pinera-quotes' },
  { slug: 'dulce-maria-loynaz', pagina: 'https://www.brainyquote.com/authors/dulce-maria-loynaz-quotes' },
  { slug: 'nicolas-guillen', pagina: 'https://www.brainyquote.com/authors/nicolas-guillen-quotes' },
  { slug: 'severo-sarduy', pagina: 'https://www.brainyquote.com/authors/severo-sarduy-quotes' },
  { slug: 'cintio-vitier', pagina: 'https://www.brainyquote.com/authors/cintio-vitier-quotes' },
  { slug: 'augusto-monterroso', pagina: 'https://www.brainyquote.com/authors/augusto-monterroso-quotes' },
  { slug: 'miguel-angel-asturias', pagina: 'https://www.brainyquote.com/authors/miguel-angel-asturias-quotes' },
  { slug: 'augusto-roa-bastos', pagina: 'https://www.brainyquote.com/authors/augusto-roa-bastos-quotes' },
  { slug: 'juan-carlos-onetti', pagina: 'https://www.brainyquote.com/authors/juan-carlos-onetti-quotes' },
  { slug: 'felisberto-hernandez', pagina: 'https://www.brainyquote.com/authors/felisberto-hernandez-quotes' },
  { slug: 'idea-vilarino', pagina: 'https://www.brainyquote.com/authors/idea-vilarino-quotes' },
  { slug: 'ida-vitale', pagina: 'https://www.brainyquote.com/authors/ida-vitale-quotes' },
  { slug: 'cristina-peri-rossi', pagina: 'https://www.brainyquote.com/authors/cristina-peri-rossi-quotes' },
  { slug: 'ricardo-piglia', pagina: 'https://www.brainyquote.com/authors/ricardo-piglia-quotes' },
  { slug: 'juan-jose-saer', pagina: 'https://www.brainyquote.com/authors/juan-jose-saer-quotes' },
  { slug: 'manuel-puig', pagina: 'https://www.brainyquote.com/authors/manuel-puig-quotes' },
  { slug: 'roberto-fontanarrosa', pagina: 'https://www.brainyquote.com/authors/roberto-fontanarrosa-quotes' },
  { slug: 'victoria-ocampo', pagina: 'https://www.brainyquote.com/authors/victoria-ocampo-quotes' },
  { slug: 'silvina-ocampo', pagina: 'https://www.brainyquote.com/authors/silvina-ocampo-quotes' },
  { slug: 'leopoldo-marechal', pagina: 'https://www.brainyquote.com/authors/leopoldo-marechal-quotes' },
  { slug: 'antonio-porchia', pagina: 'https://www.brainyquote.com/authors/antonio-porchia-quotes' },
  { slug: 'maria-elena-walsh', pagina: 'https://www.brainyquote.com/authors/maria-elena-walsh-quotes' },
  { slug: 'juan-gelman', pagina: 'https://www.brainyquote.com/authors/juan-gelman-quotes' },
  { slug: 'tomas-eloy-martinez', pagina: 'https://www.brainyquote.com/authors/tomas-eloy-martinez-quotes' },
  { slug: 'beatriz-sarlo', pagina: 'https://www.brainyquote.com/authors/beatriz-sarlo-quotes' },
  { slug: 'cesar-aira', pagina: 'https://www.brainyquote.com/authors/cesar-aira-quotes' },
  { slug: 'claudia-pineiro', pagina: 'https://www.brainyquote.com/authors/claudia-pineiro-quotes' },
  { slug: 'mariana-enriquez', pagina: 'https://www.brainyquote.com/authors/mariana-enriquez-quotes' },
  { slug: 'rodolfo-walsh', pagina: 'https://www.brainyquote.com/authors/rodolfo-walsh-quotes' },
  { slug: 'osvaldo-soriano', pagina: 'https://www.brainyquote.com/authors/osvaldo-soriano-quotes' },
  { slug: 'martin-caparros', pagina: 'https://www.brainyquote.com/authors/martin-caparros-quotes' },
  { slug: 'rene-favaloro', pagina: 'https://www.brainyquote.com/authors/rene-favaloro-quotes' },
  { slug: 'jose-donoso', pagina: 'https://www.brainyquote.com/authors/jose-donoso-quotes' },
  { slug: 'raul-zurita', pagina: 'https://www.brainyquote.com/authors/raul-zurita-quotes' },
  { slug: 'pedro-lemebel', pagina: 'https://www.brainyquote.com/authors/pedro-lemebel-quotes' },
  { slug: 'humberto-maturana', pagina: 'https://www.brainyquote.com/authors/humberto-maturana-quotes' },
  { slug: 'diamela-eltit', pagina: 'https://www.brainyquote.com/authors/diamela-eltit-quotes' },
  { slug: 'alejandro-zambra', pagina: 'https://www.brainyquote.com/authors/alejandro-zambra-quotes' },
  { slug: 'antonio-skarmeta', pagina: 'https://www.brainyquote.com/authors/antonio-skarmeta-quotes' },
  { slug: 'luis-sepulveda', pagina: 'https://www.brainyquote.com/authors/luis-sepulveda-quotes' },
  { slug: 'elena-garro', pagina: 'https://www.brainyquote.com/authors/elena-garro-quotes' },
  { slug: 'juan-jose-arreola', pagina: 'https://www.brainyquote.com/authors/juan-jose-arreola-quotes' },
  { slug: 'jorge-ibarguengoitia', pagina: 'https://www.brainyquote.com/authors/jorge-ibarguengoitia-quotes' },
  { slug: 'fernando-del-paso', pagina: 'https://www.brainyquote.com/authors/fernando-del-paso-quotes' },
  { slug: 'sergio-pitol', pagina: 'https://www.brainyquote.com/authors/sergio-pitol-quotes' },
  { slug: 'guadalupe-nettel', pagina: 'https://www.brainyquote.com/authors/guadalupe-nettel-quotes' },
  { slug: 'valeria-luiselli', pagina: 'https://www.brainyquote.com/authors/valeria-luiselli-quotes' },
  { slug: 'cristina-rivera-garza', pagina: 'https://www.brainyquote.com/authors/cristina-rivera-garza-quotes' },
  { slug: 'angeles-mastretta', pagina: 'https://www.brainyquote.com/authors/angeles-mastretta-quotes' },
  { slug: 'jose-vasconcelos', pagina: 'https://www.brainyquote.com/authors/jose-vasconcelos-quotes' },
  { slug: 'margo-glantz', pagina: 'https://www.brainyquote.com/authors/margo-glantz-quotes' },
  { slug: 'jose-revueltas', pagina: 'https://www.brainyquote.com/authors/jose-revueltas-quotes' },
  { slug: 'luis-villoro', pagina: 'https://www.brainyquote.com/authors/luis-villoro-quotes' },
  { slug: 'alvaro-mutis', pagina: 'https://www.brainyquote.com/authors/alvaro-mutis-quotes' },
  { slug: 'william-ospina', pagina: 'https://www.brainyquote.com/authors/william-ospina-quotes' },
  { slug: 'hector-abad-faciolince', pagina: 'https://www.brainyquote.com/authors/hector-abad-faciolince-quotes' },
  { slug: 'juan-gabriel-vasquez', pagina: 'https://www.brainyquote.com/authors/juan-gabriel-vasquez-quotes' },
  { slug: 'fernando-vallejo', pagina: 'https://www.brainyquote.com/authors/fernando-vallejo-quotes' },
  { slug: 'estanislao-zuleta', pagina: 'https://www.brainyquote.com/authors/estanislao-zuleta-quotes' },
  { slug: 'nicolas-gomez-davila', pagina: 'https://www.brainyquote.com/authors/nicolas-gomez-davila-quotes' },
  { slug: 'piedad-bonnett', pagina: 'https://www.brainyquote.com/authors/piedad-bonnett-quotes' },
  { slug: 'laura-restrepo', pagina: 'https://www.brainyquote.com/authors/laura-restrepo-quotes' },
  { slug: 'julio-ramon-ribeyro', pagina: 'https://www.brainyquote.com/authors/julio-ramon-ribeyro-quotes' },
  { slug: 'jose-maria-arguedas', pagina: 'https://www.brainyquote.com/authors/jose-maria-arguedas-quotes' },
  { slug: 'alfredo-bryce-echenique', pagina: 'https://www.brainyquote.com/authors/alfredo-bryce-echenique-quotes' },
  { slug: 'arturo-uslar-pietri', pagina: 'https://www.brainyquote.com/authors/arturo-uslar-pietri-quotes' },
  { slug: 'romulo-gallegos', pagina: 'https://www.brainyquote.com/authors/romulo-gallegos-quotes' },
  { slug: 'rafael-cadenas', pagina: 'https://www.brainyquote.com/authors/rafael-cadenas-quotes' },
  { slug: 'gioconda-belli', pagina: 'https://www.brainyquote.com/authors/gioconda-belli-quotes' },
  { slug: 'sergio-ramirez', pagina: 'https://www.brainyquote.com/authors/sergio-ramirez-quotes' },
  { slug: 'juan-bosch', pagina: 'https://www.brainyquote.com/authors/juan-bosch-quotes' },
  { slug: 'gonzalo-torrente-ballester', pagina: 'https://www.brainyquote.com/authors/gonzalo-torrente-ballester-quotes' },
  { slug: 'carmen-laforet', pagina: 'https://www.brainyquote.com/authors/carmen-laforet-quotes' },
  { slug: 'juan-marse', pagina: 'https://www.brainyquote.com/authors/juan-marse-quotes' },
  { slug: 'juan-goytisolo', pagina: 'https://www.brainyquote.com/authors/juan-goytisolo-quotes' },
  { slug: 'rafael-sanchez-ferlosio', pagina: 'https://www.brainyquote.com/authors/rafael-sanchez-ferlosio-quotes' },
  { slug: 'francisco-umbral', pagina: 'https://www.brainyquote.com/authors/francisco-umbral-quotes' },
  { slug: 'luis-cernuda', pagina: 'https://www.brainyquote.com/authors/luis-cernuda-quotes' },
  { slug: 'max-aub', pagina: 'https://www.brainyquote.com/authors/max-aub-quotes' },
  { slug: 'jose-bergamin', pagina: 'https://www.brainyquote.com/authors/jose-bergamin-quotes' },
  { slug: 'julian-marias', pagina: 'https://www.brainyquote.com/authors/julian-marias-quotes' },
  { slug: 'enrique-vila-matas', pagina: 'https://www.brainyquote.com/authors/enrique-vila-matas-quotes' },
  { slug: 'juan-jose-millas', pagina: 'https://www.brainyquote.com/authors/juan-jose-millas-quotes' },
  { slug: 'luis-landero', pagina: 'https://www.brainyquote.com/authors/luis-landero-quotes' },
  { slug: 'manuel-vicent', pagina: 'https://www.brainyquote.com/authors/manuel-vicent-quotes' },
  { slug: 'manuel-vazquez-montalban', pagina: 'https://www.brainyquote.com/authors/manuel-vazquez-montalban-quotes' },
  { slug: 'adela-cortina', pagina: 'https://www.brainyquote.com/authors/adela-cortina-quotes' },
  { slug: 'victoria-camps', pagina: 'https://www.brainyquote.com/authors/victoria-camps-quotes' },
  { slug: 'emilio-lledo', pagina: 'https://www.brainyquote.com/authors/emilio-lledo-quotes' },
  { slug: 'jose-antonio-marina', pagina: 'https://www.brainyquote.com/authors/jose-antonio-marina-quotes' },
  { slug: 'eduardo-punset', pagina: 'https://www.brainyquote.com/authors/eduardo-punset-quotes' },
  { slug: 'irene-vallejo', pagina: 'https://www.brainyquote.com/authors/irene-vallejo-quotes' },
  { slug: 'jorge-wagensberg', pagina: 'https://www.brainyquote.com/authors/jorge-wagensberg-quotes' },
  { slug: 'clara-campoamor', pagina: 'https://www.brainyquote.com/authors/clara-campoamor-quotes' },
  { slug: 'salvador-de-madariaga', pagina: 'https://www.brainyquote.com/authors/salvador-de-madariaga-quotes' },
  { slug: 'ramon-j-sender', pagina: 'https://www.brainyquote.com/authors/ramon-j-sender-quotes' },
  { slug: 'fernando-aramburu', pagina: 'https://www.brainyquote.com/authors/fernando-aramburu-quotes' },
];

/*
 * El canal de corrección y retirada y SM-C6 — Historia 35.8, FR-69, AD-32, AD-35.
 *
 * Las cuatro constantes que siguen **las fija Héctor; ningún agente les da valor**. Las lee solo
 * `npm run peticion` (`tools/peticion.ts`), nunca el sitio: sin valor, la orden lista y lo
 * dice, pero no juzga plazo, no elige muestra ni juzga SM-C6. Son literales, como las de arriba.
 */

/**
 * Cuántos días puede seguir sin resolver una petición de corregir o retirar antes de que la
 * consulta la nombre como vencida — Historia 35.8, FR-69. Lo fija Héctor.
 */
export const PLAZO_DE_RESPUESTA_A_RETIRADA_DIAS: number | undefined = undefined;

/**
 * Cuántas atribuidas publicadas al cierre de un mes se auditan contra una fuente que las documente
 * — Historia 35.8, SM-C6. La muestra la eligen sin mano las de menor SHA-256 de `{slug}|{mes}`.
 * Lo fija Héctor.
 */
export const MUESTRA_DE_AUDITORIA_SM_C6: number | undefined = undefined;

/**
 * Cuántas atribuidas publicadas tiene que tener un mes para que SM-C6 lo juzgue — Historia 35.8.
 * Por debajo no se juzga, y el cero no se lee como calidad. Lo fija Héctor.
 */
export const MIN_ATRIBUIDAS_PARA_JUZGAR_SM_C6: number | undefined = undefined;

/**
 * La proporción mal atribuida de la auditoría (entre 0 y 1) por encima de la cual SM-C6 salta, en
 * dos meses seguidos — Historia 35.8. Lo fija Héctor.
 */
export const MAX_PROPORCION_MAL_ATRIBUIDA_SM_C6: number | undefined = undefined;

/**
 * La proporción mal traducida de la segunda muestra de la auditoría —solo traducción propia— (entre
 * 0 y 1) por encima de la cual SM-C6 salta, en dos meses cerrados seguidos y sobre su propia
 * población — Historia 35.11, SM-C6 v9.2. Se juzga aparte de la mal atribuida, con el mismo mínimo.
 * Lo fija Héctor.
 */
export const MAX_PROPORCION_MAL_TRADUCIDA_SM_C6: number | undefined = undefined;
