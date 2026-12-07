/**
 * ────────────────────────────────────────────────────────────────
 *  NYHETER
 * ────────────────────────────────────────────────────────────────
 *  SÅ HÄR LÄGGER DU UPP EN NY NYHET:
 *
 *   1. Kopiera ett helt block nedan (från `{` till `},`).
 *   2. Klistra in det ÖVERST i listan, direkt efter raden `export const nyheter ... = [`.
 *   3. Ändra:
 *        slug     – adressen, med små bokstäver och bindestreck (t.ex. "nytt-lag-startar")
 *        titel    – nyhetens rubrik
 *        datum    – publiceringsdatum, skrivet som "2026-12-07"
 *        ingress  – en eller två meningar som sammanfattar nyheten
 *        bild     – namnet på en bild ur content/bilder.ts
 *        text     – själva artikeln. Tom rad = nytt stycke.
 *                   En rad som börjar med ## blir en mellanrubrik.
 *   4. Spara filen. Nyheten syns direkt på /nyheter och på startsidan.
 *
 *  Nyheter sorteras automatiskt med den senaste först.
 * ────────────────────────────────────────────────────────────────
 */

import type { BildNyckel } from "./bilder";

export type Nyhet = {
  slug: string;
  titel: string;
  datum: string;
  ingress: string;
  bild: BildNyckel;
  kategori: "Föreningsnytt" | "Match" | "Evenemang" | "Verksamhet";
  text: string;
};

/* ⚠️  PLATSHÅLLARE
   Nyheterna nedan är exempel som visar hur nyhetssidan fungerar.
   De beskriver INTE verkliga händelser i föreningen.
   Ersätt dem med föreningens egna nyheter innan publicering. */

export const nyheter: Nyhet[] = [
  {
    slug: "sasongen-drar-igang",
    titel: "Säsongen drar igång – nya spelare välkomna",
    datum: "2026-11-24",
    ingress:
      "Träningarna rullar igång för alla lag. Du som vill prova är välkommen att komma förbi utan att anmäla dig i förväg.",
    bild: "traning",
    kategori: "Verksamhet",
    text: `Nu drar vi igång säsongen igen. Alla lag börjar träna enligt schemat, och vi har plats för fler spelare i flera åldersgrupper.

## Du behöver inte anmäla dig i förväg

Kom till planen i träningskläder och ett par skor som går att springa i. Resten löser vi på plats. Har du inga fotbollsskor har föreningen utrustning att låna ut – säg bara till ledaren när du kommer.

## Tider och plats

Aktuella träningstider får du av ledarna eller genom att höra av dig till föreningen via kontaktformuläret. Vi lägger ut schemat här så snart det är spikat för hela säsongen.

Vi ses på planen.`,
  },
  {
    slug: "arsmote-kallelse",
    titel: "Kallelse till årsmöte",
    datum: "2026-11-10",
    ingress:
      "Alla medlemmar kallas till föreningens årsmöte. På årsmötet beslutar medlemmarna om verksamheten, ekonomin och styrelsen för kommande år.",
    bild: "vuxentraning",
    kategori: "Föreningsnytt",
    text: `Föreningens medlemmar kallas härmed till årsmöte. Årsmötet är föreningens högsta beslutande organ, och varje medlem har en röst.

## Det här beslutar årsmötet om

Mötet går igenom verksamhetsberättelsen och den ekonomiska redovisningen för året som gått, beslutar om ansvarsfrihet för styrelsen, fastställer medlemsavgiften för kommande säsong och väljer ny styrelse.

## Vill du påverka?

Du som är medlem kan lämna in förslag till årsmötet. Skicka ditt förslag till styrelsen i god tid före mötet, så tas det upp på dagordningen.

Datum, tid och plats meddelas till alla medlemmar. Har du frågor om årsmötet är du välkommen att höra av dig till styrelsen.`,
  },
  {
    slug: "ledare-sokes",
    titel: "Vi söker fler ledare och föräldrar som vill hjälpa till",
    datum: "2026-10-28",
    ingress:
      "Föreningen växer, och då behövs fler vuxna omkring lagen. Du behöver ingen fotbollsbakgrund – viljan att finnas där räcker långt.",
    bild: "tranare",
    kategori: "Föreningsnytt",
    text: `Allt arbete i SSFS är ideellt. Att verksamheten fungerar beror på att medlemmar och föräldrar lägger sin tid på den. Nu behöver vi bli fler.

## Vad behövs?

Vi söker ledare som kan vara med på träningar, men också vuxna som kan hjälpa till med annat: skjuts till matcher, kontakt med kommunen, kiosk vid hemmamatcher eller administration i kansliet.

## Du behöver inte kunna fotboll

Det viktigaste är att du är pålitlig och tycker om att vara runt barn och ungdomar. Föreningen hjälper dig in i rollen, och nya ledare går aldrig ensamma från början.

Hör av dig via kontaktformuläret så berättar vi mer.`,
  },
];

/** Nyheterna sorterade med den senaste först. */
export const nyheterSorterade = [...nyheter].sort((a, b) =>
  b.datum.localeCompare(a.datum)
);

export function hamtaNyhet(slug: string): Nyhet | undefined {
  return nyheter.find((n) => n.slug === slug);
}
