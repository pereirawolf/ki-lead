// Kennung einer Meldungsfassung (LEAD-Meldung-v2, `meldung_id`). Bis 0.9.17 in src/pipeline/nachbearbeitung-v2.ts.

/** UUID Version 7 (zeitlich sortierbar, RFC 9562); `zufall` liefert Zahlen in [0, 1) (Tests) */
export function uuidV7(jetzt: Date, zufall?: () => number): string {
  const b = new Uint8Array(16);
  if (zufall) for (let i = 0; i < 16; i++) b[i] = Math.floor(zufall() * 256) & 255;
  else globalThis.crypto.getRandomValues(b);
  let ms = Math.max(0, Math.floor(jetzt.getTime()));
  for (let i = 5; i >= 0; i--) {
    b[i] = ms % 256;
    ms = Math.floor(ms / 256);
  }
  b[6] = (b[6]! & 0x0f) | 0x70;
  b[8] = (b[8]! & 0x3f) | 0x80;
  const hex = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
