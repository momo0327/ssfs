/** Svenska datum- och textformat. */

const MANADER = [
  "januari", "februari", "mars", "april", "maj", "juni",
  "juli", "augusti", "september", "oktober", "november", "december",
];

/** "2026-11-24" → "24 november 2026" */
export function datumLangt(iso: string): string {
  const [ar, man, dag] = iso.split("-").map(Number);
  if (!ar || !man || !dag) return iso;
  return `${dag} ${MANADER[man - 1]} ${ar}`;
}

/** "2026-11-24" → "24 nov" */
export function datumKort(iso: string): string {
  const [, man, dag] = iso.split("-").map(Number);
  if (!man || !dag) return iso;
  return `${dag} ${MANADER[man - 1].slice(0, 3)}`;
}

export function cx(...delar: (string | false | null | undefined)[]): string {
  return delar.filter(Boolean).join(" ");
}
