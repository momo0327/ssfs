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
  kategori: "Föreningsnytt" | "Evenemang" | "Verksamhet" | "I media";
  text: string;
  /** Extern artikel som nyheten hänvisar till, när det finns en. */
  kalla?: { titel: string; utgivare: string; url: string };
};

/* ⚠️  PLATSHÅLLARE
   Nyheterna nedan är exempel som visar hur nyhetssidan fungerar.
   De beskriver INTE verkliga händelser i föreningen.
   Ersätt dem med föreningens egna nyheter innan publicering. */

export const nyheter: Nyhet[] = [
  {
    slug: "svt-om-laxhjalpen-i-gardsten",
    titel: "SVT: Så höjde de betygen med läxhjälp i Gårdsten",
    datum: "2019-01-31",
    ingress:
      "SVT Nyheter Väst besökte läxhjälpen i Gårdsten och träffade fyra gymnasieelever som kom in på sina förstahandsval – bland annat tack vare läxhjälpen.",
    bild: "svtLaxhjalp",
    kategori: "I media",
    kalla: {
      titel: "Så höjde de betygen med läxhjälp i Gårdsten",
      utgivare: "SVT Nyheter Väst",
      url: "https://www.svt.se/nyheter/lokalt/vast/sa-hojde-de-betygen-med-laxhjalp-i-gardsten",
    },
    text: `SVT Nyheter Väst skrev i januari 2019 om läxhjälpen i Gårdsten. Reportaget beskriver hur svensk-somaliska föreningen i området såg ett behov av läxhjälp och startade verksamheten, som drivs ideellt i samarbete med Röda Korsets Ungdomsförbund.

## Fyra elever berättar

Reportern träffade fyra gymnasieelever som regelbundet besökte läxhjälpen. Alla fyra kom in på sina förstahandsval på gymnasiet – bland annat tack vare läxhjälpen, skriver SVT.

– Jag kommer hit för att få hjälp att göra mina läxor som jag inte kan göra klart hemma, säger en av eleverna i artikeln.

## Varför det behövs

SVT sätter läxhjälpen i ett större sammanhang: över 17 000 elever gick ut grundskolan utan att vara behöriga till gymnasiet, och i Angered var nästan varannan elev obehörig.

Artikeln är från 2019. Läxhjälpen har förändrats sedan dess – i dag håller vi till på Lilla Gårdstensskolan måndagar och onsdagar 17–19.`,
  },
  {
    slug: "laxhjalpen-igang",
    titel: "Läxhjälpen är igång på Lilla Gårdstensskolan",
    datum: "2026-12-15",
    ingress:
      "Måndagar och onsdagar 17–19 finns vi på plats på Lilla Gårdstensskolan för alla som behöver stöd med skolarbetet. Du behöver inte anmäla dig i förväg.",
    bild: "laxhjalp",
    kategori: "Verksamhet",
    text: `Läxhjälpen håller till på Lilla Gårdstensskolan måndagar och onsdagar klockan 17–19, i samarbete med Röda Korsets Ungdomsförbund. Alla barn och ungdomar är välkomna, oavsett vilken skola man går i eller vilket ämne det handlar om.

## Du behöver inte anmäla dig

Kom förbi med det du jobbar med just nu. Har du ingen särskild läxa går det lika bra att öva på något du tycker är svårt, eller att bara sitta i lugn och ro och plugga.

## Vad vi kan hjälpa till med

Våra ledare hjälper till med skolarbetet i de flesta ämnen. Lika viktigt är den lugna studiemiljön och att det finns vuxna i rummet som bryr sig om hur det går.

Hör av dig till föreningen om du har frågor.`,
  },
  {
    slug: "lovaktiviteter-planeras",
    titel: "Vi planerar aktiviteter för kommande lov",
    datum: "2026-12-08",
    ingress:
      "Under skolloven arrangerar föreningen aktiviteter, läger och utflykter. Nu planerar vi programmet för nästa lov.",
    bild: "gympasal",
    kategori: "Evenemang",
    text: `När skolan är stängd blir dagarna lätt långa. Därför arrangerar föreningen aktiviteter under loven – allt från idrott och utflykter till läger.

## Varför loven är viktiga

Lovaktiviteterna ger barn och ungdomar möjlighet att upptäcka nya miljöer, utveckla sina intressen och skapa nya vänskapsrelationer. För många är det också veckans enda chans att komma utanför det egna området.

## Vill du vara med och planera?

Föräldrar och andra vuxna som vill hjälpa till med lovverksamheten är varmt välkomna. Det behövs både följeslagare på utflykter och personer som kan hjälpa till med planeringen.

Programmet publiceras här så snart det är klart.`,
  },
  {
    slug: "fotboll-och-inomhusfotboll",
    titel: "Fotbollen rullar på i fem idrottshallar",
    datum: "2026-12-20",
    ingress:
      "Under helgerna spelar vi fotboll och inomhusfotboll. Verksamheten är spridd över fem hallar i Nordost, och alla är välkomna att prova.",
    bild: "fotboll",
    kategori: "Verksamhet",
    text: `Fotbollen är den del av verksamheten som föreningen en gång började med, och den är fortfarande navet. Under helgerna arrangerar vi fotboll, inomhusfotboll och andra fysiska aktiviteter för barn och ungdomar.

## Fem hallar i Nordost

Verksamheten håller till i Lärjehallen, Rannebergshallen, Vettleskolans sporthall och Lilla Gårdstensskolans gymnastiksal. I Lövgärdet sker den i samarbete med SISU.

## Mer än matchresultat

Genom idrotten arbetar vi med fysisk och psykisk hälsa, samarbete, ansvarstagande, disciplin och respekt för andra. Man behöver ingen tidigare erfarenhet och ingen egen utrustning för att börja.

Vill du prova är du välkommen att höra av dig, så berättar vi var och när närmaste träning är.`,
  },
];

/** Nyheterna sorterade med den senaste först. */
export const nyheterSorterade = [...nyheter].sort((a, b) =>
  b.datum.localeCompare(a.datum)
);

export function hamtaNyhet(slug: string): Nyhet | undefined {
  return nyheter.find((n) => n.slug === slug);
}
