/**
 * ────────────────────────────────────────────────────────────────
 *  BILDREGISTER
 * ────────────────────────────────────────────────────────────────
 *  Alla bilder på webbplatsen är samlade här.
 *
 *  ATT BYTA TILL EN EGEN SSFS-BILD:
 *   1. Lägg bildfilen i mappen  /public/img/   (t.ex. traning-angered.jpg)
 *   2. Ändra raden nedan till:  src: "/img/traning-angered.jpg"
 *   3. Ta bort raden `foto: { ... }`  (fotografkrediten behövs inte längre)
 *   4. Skriv en beskrivande `alt`-text på svenska.
 *
 *  Allt annat – beskärning, storlekar, laddning – sköts automatiskt.
 *
 *  Bilderna nedan kommer från Unsplash och används enligt Unsplash-licensen.
 *  De föreställer INTE SSFS medlemmar eller SSFS verksamhet, utan är
 *  tillfälliga illustrationer i väntan på föreningens egna foton.
 * ────────────────────────────────────────────────────────────────
 */

export type Bild = {
  src: string;
  alt: string;
  /** Fotografkredit. Utelämnas för föreningens egna bilder. */
  foto?: { av: string; kalla: string };
  /** Bildens fokuspunkt vid beskärning, t.ex. "50% 35%". */
  fokus?: string;
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const bilder = {
  /** Startsidans hero: kvällsträning under strålkastare. */
  hero: {
    src: u("1785003897037-d7f67231b232"),
    alt: "Spelare på en upplyst fotbollsplan en mörk kväll, sedd genom målnätet.",
    foto: { av: "Paul Lora", kalla: "Unsplash" },
    fokus: "50% 55%",
  },

  /** Ungdomsmatch på gräs – nordisk breddfotboll. */
  ungdomsmatch: {
    src: u("1598880513655-d1c6d4b2dfbf"),
    alt: "Unga spelare i röda och svartvita tröjor kämpar om bollen under en match på gräsplan.",
    foto: { av: "Lars Bo Nielsen", kalla: "Unsplash" },
    fokus: "50% 40%",
  },

  /** Laget samlat i ring framför bostadshus. */
  samling: {
    src: u("1721924885411-a65796c8af48"),
    alt: "Ett fotbollslag står samlat i en ring med armarna om varandra på en konstgräsplan framför bostadshus.",
    foto: { av: "Omar Ramadan", kalla: "Unsplash" },
    fokus: "50% 45%",
  },

  /** Tränare med barnlag. */
  tranare: {
    src: u("1526232761682-d26e03ac148e"),
    alt: "En tränare böjer sig ner och pratar med en grupp barn i fotbollskläder på planen.",
    foto: { av: "Adrià Crehuet Cano", kalla: "Unsplash" },
    fokus: "50% 40%",
  },

  /** Uppvärmning med bollar i förgrunden. */
  traning: {
    src: u("1778728364196-7615cdb51b8c"),
    alt: "Fotbollar uppradade på konstgräset medan spelare värmer upp i bakgrunden.",
    foto: { av: "Leo_Visions", kalla: "Unsplash" },
    fokus: "50% 50%",
  },

  /** Vuxenträning på inhägnad plan. */
  vuxentraning: {
    src: u("1767731154269-904a69c11fe4"),
    alt: "Två spelare i västar går över en inhägnad konstgräsplan under en träning.",
    foto: { av: "Christopher Lemercier", kalla: "Unsplash" },
    fokus: "50% 50%",
  },

  /** Barn och ungdomar på plan, dagsljus. */
  barnOchUngdom: {
    src: u("1744565473172-a3c64b1e1bbb"),
    alt: "Barn spelar fotboll på en kommunal idrottsanläggning med bostadsområde i bakgrunden.",
    foto: { av: "Raymond Yeung", kalla: "Unsplash" },
    fokus: "50% 60%",
  },

  /** Spelare i närkamp – används till turneringar. */
  turnering: {
    src: u("1431324155629-1a6deb1dec8d"),
    alt: "Spelare i närkamp om bollen under en fotbollsmatch på gräsplan.",
    foto: { av: "Abigail Keenan", kalla: "Unsplash" },
    fokus: "50% 45%",
  },

  /** Kritstreck på gräs – lugn, abstrakt bild. */
  kritstreck: {
    src: u("1772707715064-63ff704dfcf8"),
    alt: "En vit sidlinje målad på en grön gräsplan.",
    foto: { av: "Riccardo Bernucci", kalla: "Unsplash" },
    fokus: "50% 50%",
  },

  /** Boll på gräs – neutral bild för nyheter utan egen bild. */
  reserv: {
    src: u("1579952363873-27f3bade9f55"),
    alt: "En vit och blå fotboll ligger på en grön gräsplan.",
    foto: { av: "Connor Coyne", kalla: "Unsplash" },
    fokus: "50% 50%",
  },
} satisfies Record<string, Bild>;

export type BildNyckel = keyof typeof bilder;
