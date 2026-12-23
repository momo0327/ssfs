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

  epost: "mfmsam@hotmail.com",
  epostPlatshallare: false,

  telefon: "076-082 83 89",
  telefonPlatshallare: false,

  adress: {
    gata: "Muskotgatan 37",
    postnummer: "424 41",
    ort: "Angered",
    kommun: "Göteborgs stad",
    platshallare: false,
  },

  organisationsnummer: "802488-8045",
  organisationsnummerPlatshallare: false,

  bankgiro: "554-7815",
  bankgiroPlatshallare: false,

  swish: "123 326 03 95",
  swishPlatshallare: false,

  grundatAr: "2014",
  grundatArPlatshallare: false,

  /** Tom tills föreningen har konton att länka till. Sidfoten döljer
   *  avsnittet automatiskt när listan är tom. */
  sociala: [] as { namn: string; url: string; platshallare?: boolean }[],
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
