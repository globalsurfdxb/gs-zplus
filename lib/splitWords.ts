/**
 * Wraps each word of a text/HTML string in <span class="tw inline-block" style="--w:index"> for word-by-word reveals.
 * Tags (e.g. <span class="text-primary">, <br />) and the spaces between words are kept exactly as they are,
 * so the text content crawlers and screen readers get does not change.
 */
export function splitWords(html: string) {
  let index = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) =>
      part.startsWith("<")
        ? part
        : part
            .split(/(\s+)/)
            .map((word) => (!word || /^\s+$/.test(word) ? word : `<span class="tw inline-block" style="--w:${index++}">${word}</span>`))
            .join(""),
    )
    .join("");
}
