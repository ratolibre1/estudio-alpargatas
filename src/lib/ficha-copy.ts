/** Links internos en textos de ficha: `[texto](/ruta)`. Solo rutas del sitio (empiezan con `/`). */
const INTERNAL_LINK = /\[([^\]]+)\]\((\/(?!\/)[^)\s]*)\)/g;

export type FichaCopySegment = { text: string; href?: string };

export function fichaCopySegments(text?: string): FichaCopySegment[] {
  if (!text) return [];
  const out: FichaCopySegment[] = [];
  let last = 0;
  for (const m of text.matchAll(INTERNAL_LINK)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/** El mismo texto sin la sintaxis de link (para aria-label, metadatos, etc.). */
export function fichaCopyPlain(text?: string): string | undefined {
  return text?.replace(INTERNAL_LINK, '$1');
}
