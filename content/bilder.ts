/**
 * ────────────────────────────────────────────────────────────────
 *  BILDREGISTER
 * ────────────────────────────────────────────────────────────────
 *  Alla bilder på webbplatsen är samlade här.
 *
 *  Bilderna är föreningens egna foton och ligger i /public/img/.
 *
 *  ATT BYTA UT EN BILD:
 *   1. Lägg den nya bildfilen i mappen  /public/img/
 *   2. Ändra `src` nedan till filens namn, t.ex. "/img/min-nya-bild.jpg"
 *   3. Skriv en beskrivande `alt`-text på svenska
 *   4. Justera `fokus` om viktiga delar av bilden beskärs bort
 *
 *  Beskärning, bildstorlekar och laddning sköts automatiskt.
 *
 *  OM PERSONUPPGIFTER: bilderna föreställer identifierbara barn och
 *  ungdomar och publiceras med föreningens godkännande. Ett samtycke kan
 *  tas tillbaka – ska en bild tas bort räcker det att byta ut raden nedan
 *  och radera filen ur /public/img/.
 * ────────────────────────────────────────────────────────────────
 */

/**
 * Styr vilka bilder webbplatsen visar.
 *
 * `true`  → föreningens egna foton i /public/img/ (nuvarande läge).
 * `false` → tillfälliga Unsplash-bilder.
 *
 * Föreningen har bekräftat att de egna fotona får publiceras. Bilderna
 * föreställer identifierbara barn och ungdomar, så ska en enskild bild
 * tas bort byter man ut raden för den bilden nedan.
 */
export const ANVAND_EGNA_FOTON = true;

export type Bild = {
  src: string;
  alt: string;
  /** Fotografkredit. Behövs inte för föreningens egna bilder. */
  foto?: { av: string; kalla: string };
  /** Bildens fokuspunkt vid beskärning, t.ex. "50% 35%". */
  fokus?: string;
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

/** Väljer föreningens eget foto när samtycket är klart, annars reservbilden. */
function valj(eget: Bild, reserv: Bild): Bild {
  return ANVAND_EGNA_FOTON ? eget : reserv;
}

export const bilder = {
  /**
   * Startsidans hero.
   *
   * Här används med flit en bild från Unsplash i stället för ett av
   * föreningens egna foton. Bilden föreställer INTE SSFS verksamhet
   * eller medlemmar, och är därför krediterad i bildens hörn.
   *
   * Vill ni i stället använda ett eget foto: byt `src` mot filen i
   * /public/img/, skriv en ny `alt`-text och ta bort raden `foto:`.
   * Föreningens egna läxhjälpsbilder finns kvar och används på
   * startsidans övriga sektioner och på verksamhetssidan.
   */
  hero: {
    src: u("1588072432836-e10032774350"),
    alt: "En pojke i glasögon sitter vid ett bord i ett klassrum och arbetar koncentrerat i sin bok tillsammans med andra barn.",
    foto: { av: "CDC", kalla: "Unsplash" },
    fokus: "60% 45%",
  },

  /** Läxhjälp: grupp kring bordet med ledare. */
  laxhjalp: valj(
    {
    src: "/img/laxhjalp-grupp.jpg",
    alt: "En ledare sitter vid bordet tillsammans med fyra ungdomar som arbetar med böcker och anteckningar under läxhjälpen.",
    fokus: "55% 45%",
    },
    {
      src: u("1796274329616-35605402519d"),
      alt: "Barn sitter vid bänkar och skriver i sina block under en lektion.",
      foto: { av: "", kalla: "Unsplash" },
      fokus: "40% 45%",
    }
  ),

  /** Läxhjälp: ungdomar som pluggar tillsammans på kvällen. */
  studier: valj(
    {
    src: "/img/laxhjalp-kvall.jpg",
    alt: "Ungdomar sitter tätt tillsammans och skriver i sina block medan en ledare står bredvid och hjälper till.",
    fokus: "50% 55%",
    },
    {
      src: u("1460518451285-97b6aa326961"),
      alt: "Två personer läser i böcker och antecknar vid ett träbord, sett ovanifrån.",
      foto: { av: "Alexis Brown", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Läxhjälp: ljus lokal med flera bord. */
  lokalen: valj(
    {
    src: "/img/laxhjalp-lokal.jpg",
    alt: "Föreningens lokal med flera bord där ungdomar sitter och arbetar, och en ledare som går runt och hjälper till.",
    fokus: "50% 70%",
    },
    {
      src: u("1431324155629-1a6deb1dec8d"),
      alt: "Ungdomar samlade i en ljus lokal.",
      foto: { av: "Abigail Keenan", kalla: "Unsplash" },
      fokus: "50% 45%",
    }
  ),

  /** Läxhjälp: ungdomar och ledare kring ett bord med datorer. */
  studiebord: valj(
    {
    src: "/img/laxhjalp-bord.jpg",
    alt: "Ungdomar och en ledare sitter runt ett bord med papper och en bärbar dator under läxhjälpen.",
    fokus: "50% 50%",
    },
    {
      src: u("1522202176988-66273c2fd55f"),
      alt: "Tre personer sitter vid ett bord och arbetar tillsammans.",
      foto: { av: "Brooke Cagle", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Fotboll: spelare i SSFS matchställ. */
  fotboll: valj(
    {
    src: "/img/fotboll-laget.jpg",
    alt: "Unga spelare i SSFS mörkblå matchställ samlade före match, en av dem håller en boll.",
    fokus: "50% 50%",
    },
    {
      src: u("1598880513655-d1c6d4b2dfbf"),
      alt: "Unga spelare kämpar om bollen under en match på gräsplan.",
      foto: { av: "Lars Bo Nielsen", kalla: "Unsplash" },
      fokus: "50% 40%",
    }
  ),

  /** Fotboll: laget samlat kring ledaren. */
  gemenskap: valj(
    {
    src: "/img/fotboll-samling.jpg",
    alt: "Tre spelare i SSFS matchtröjor står med ryggen mot kameran och lyssnar på sin ledare.",
    fokus: "50% 45%",
    },
    {
      src: u("1721924885411-a65796c8af48"),
      alt: "Ett lag står samlat i en ring med armarna om varandra på en plan.",
      foto: { av: "Omar Ramadan", kalla: "Unsplash" },
      fokus: "50% 45%",
    }
  ),

  /** Fotboll: träning på konstgräs. */
  traning: valj(
    {
    src: "/img/fotboll-traning.jpg",
    alt: "Barnlaget värmer upp på konstgräsplanen en solig höstdag medan ledaren leder övningen.",
    fokus: "50% 50%",
    },
    {
      src: u("1778728364196-7615cdb51b8c"),
      alt: "Fotbollar uppradade på konstgräset medan spelare värmer upp i bakgrunden.",
      foto: { av: "Leo_Visions", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Fotboll: lagbild framför målet. */
  lagbild: valj(
    {
    src: "/img/fotboll-lagbild.jpg",
    alt: "SSFS barnlag står uppställt framför målet tillsammans med sin ledare efter match.",
    fokus: "50% 45%",
    },
    {
      src: u("1526232761682-d26e03ac148e"),
      alt: "En ledare böjer sig ner och pratar med en grupp barn i idrottskläder.",
      foto: { av: "Adrià Crehuet Cano", kalla: "Unsplash" },
      fokus: "50% 40%",
    }
  ),

  /** Fotboll: lagbild en sommardag. */
  lagbildSommar: valj(
    {
    src: "/img/fotboll-lagbild-sommar.jpg",
    alt: "SSFS pojklag i mörkblå matchställ står uppställt på gräsplanen tillsammans med sin ledare en sommardag.",
    fokus: "50% 50%",
    },
    {
      src: u("1744565473172-a3c64b1e1bbb"),
      alt: "Barn spelar fotboll på en kommunal idrottsanläggning.",
      foto: { av: "Raymond Yeung", kalla: "Unsplash" },
      fokus: "50% 60%",
    }
  ),

  /** Idrott inomhus: barn och ledare i gymnastiksalen. */
  inomhusfotboll: valj(
    {
    src: "/img/gymnastiksal-grupp.jpg",
    alt: "Barn och ledare sitter på bänken framför ribbstolarna i gymnastiksalen under en inomhusaktivitet.",
    fokus: "50% 45%",
    },
    {
      src: u("1793929589321-0f635ee5c8a0"),
      alt: "Unga spelare spelar inomhusfotboll i en sporthall.",
      foto: { av: "Thomas Rodriguez", kalla: "Unsplash" },
      fokus: "50% 55%",
    }
  ),

  /** Ledare i SSFS-tröjor tillsammans med deltagarna. */
  ledare: valj(
    {
    src: "/img/ledare-sporthall.jpg",
    alt: "Fyra ledare i tröjor märkta SSFS Ledare sitter på läktaren tillsammans med en stor grupp barn och ungdomar i sporthallen.",
    fokus: "50% 55%",
    },
    {
      src: u("1526232761682-d26e03ac148e"),
      alt: "En ledare pratar med en grupp barn i idrottskläder.",
      foto: { av: "Adrià Crehuet Cano", kalla: "Unsplash" },
      fokus: "50% 40%",
    }
  ),

  /** Flickgruppen samlad. */
  flickgrupp: valj(
    {
    src: "/img/flickgrupp-omklad.jpg",
    alt: "En stor grupp flickor och unga kvinnor sitter tillsammans på bänkar i en idrottsanläggning.",
    fokus: "50% 55%",
    },
    {
      src: u("1776243773206-a29b683c97fb"),
      alt: "Barn och ungdomar gör en gemensam aktivitet utomhus på en gräsplan.",
      foto: { av: "Pierre Vaucher", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Lovaktivitet: utflykt till lekland. */
  lovaktivitet: valj(
    {
    src: "/img/lovaktivitet-gokboet.jpg",
    alt: "En grupp ungdomar poserar glatt tillsammans under en lovaktivitet inomhus.",
    fokus: "50% 45%",
    },
    {
      src: u("1776243773206-a29b683c97fb"),
      alt: "Barn och ungdomar drar rep tillsammans på en gräsplan en solig dag.",
      foto: { av: "Pierre Vaucher", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Utflykt: gruppen på Kolmårdens djurpark. */
  /* Föreningens eget lagfoto, används i startsidans bildspel. */
  fotbollLaget: {
    src: "/img/fotboll-laget-mal.jpg",
    alt: "Ett ungdomslag i marinblå matchställ står uppställda framför målet på en konstgräsplan tillsammans med sin tränare.",
    fokus: "50% 50%",
  },

  /* SVT:s foto från reportaget om läxhjälpen i Gårdsten 2019. Används
     med SVT:s tillstånd och ska alltid visas med fotobyline "SVT". */
  svtLaxhjalp: {
    src: "/img/svt-laxhjalpen-gardsten.jpg",
    alt: "Fyra gymnasieelever sitter vid ett bord med uppslagna böcker och pennor under läxhjälpen i Gårdsten. Tre av dem ler mot kameran.",
    foto: { av: "SVT", kalla: "SVT Nyheter Väst" },
    fokus: "50% 40%",
  },

  gympasal: valj(
    {
    src: "/img/lovaktivitet-gympasal.jpg",
    alt: "En grupp barn och två ledare sitter tillsammans på en bänk framför ribbstolarna i en gymnastiksal och ler mot kameran.",
    fokus: "50% 45%",
    },
    {
      src: u("1606474226448-4aa808468efc"),
      alt: "En vuxen och barn går på en skogsstig medan andra barn springer i förväg.",
      foto: { av: "Juliane Liebermann", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),

  /** Reservbild för nyheter utan egen bild. */
  reserv: valj(
    {
    src: "/img/fotboll-lagbild-sommar.jpg",
    alt: "SSFS pojklag uppställt på gräsplanen tillsammans med sin ledare.",
    fokus: "50% 50%",
    },
    {
      src: u("1579952363873-27f3bade9f55"),
      alt: "En vit och blå fotboll ligger på en grön gräsplan.",
      foto: { av: "Connor Coyne", kalla: "Unsplash" },
      fokus: "50% 50%",
    }
  ),
} as const satisfies Record<string, Bild>;

export type BildNyckel = keyof typeof bilder;
