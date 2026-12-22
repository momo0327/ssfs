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
  namn: "Svensk Somaliska Fotbollsällskapet",
  kortnamn: "SSFS",
  slogan: "Mer än en fotbollsförening",

  /** Området där verksamheten bedrivs. */
  omrade: "Nordost",

  epost: "info@ssfs.se",
  epostPlatshallare: true,

  telefon: "070-000 00 00",
  telefonPlatshallare: true,

  adress: {
    gata: "Föreningsgatan 1",
    postnummer: "424 00",
    ort: "Göteborg",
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

/**
 * Webbplatsens publika adress – används för metadata, sitemap och OG-bilder.
 *
 * Sätts via miljövariabeln NEXT_PUBLIC_SITE_URL. När föreningen har en egen
 * domän ändras den variabeln (i Vercel under Settings → Environment Variables),
 * så behöver inget i koden röras.
 */
export const webbplats = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ssfs-six.vercel.app")
    .replace(/\/+$/, ""),
  sprak: "sv-SE",
};
