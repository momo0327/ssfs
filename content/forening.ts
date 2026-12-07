/**
 * ────────────────────────────────────────────────────────────────
 *  SSFS — Föreningsuppgifter
 * ────────────────────────────────────────────────────────────────
 *  Här ändrar styrelsen kontaktuppgifter, adress och sociala medier.
 *  Ändra värdet mellan citattecknen och spara. Inget annat behöver röras.
 *
 *  ⚠️  PLATSHÅLLARE: fält markerade med `platshallare: true` innehåller
 *  ännu inte bekräftade uppgifter. De visas med en tydlig markering på
 *  webbplatsen tills riktiga uppgifter fyllts i. Sätt till `false`
 *  när uppgiften är bekräftad.
 * ────────────────────────────────────────────────────────────────
 */

export const forening = {
  namn: "Somaliska Svenska Fotbollssällskapet",
  kortnamn: "SSFS",
  slogan: "Fotboll för alla, året runt",

  epost: "info@ssfs.se",
  epostPlatshallare: true,

  telefon: "070-000 00 00",
  telefonPlatshallare: true,

  adress: {
    gata: "Föreningsgatan 1",
    postnummer: "424 00",
    ort: "Angered",
    kommun: "Göteborgs stad",
    platshallare: true,
  },

  organisationsnummer: "000000-0000",
  organisationsnummerPlatshallare: true,

  bankgiro: "000-0000",
  bankgiroPlatshallare: true,

  swish: "123 000 00 00",
  swishPlatshallare: true,

  grundatAr: "",          // Fyll i när uppgiften är bekräftad, t.ex. "2014"
  grundatArPlatshallare: true,

  sociala: [
    { namn: "Facebook", url: "https://facebook.com/", platshallare: true },
    { namn: "Instagram", url: "https://instagram.com/", platshallare: true },
  ],
} as const;

/** Webbplatsens publika adress – används för metadata, sitemap och OG-bilder. */
export const webbplats = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ssfs.se",
  sprak: "sv-SE",
};
