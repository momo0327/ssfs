/**
 * ────────────────────────────────────────────────────────────────
 *  SIDINNEHÅLL
 * ────────────────────────────────────────────────────────────────
 *  All text på webbplatsens sidor finns här. Ändra texten mellan
 *  citattecknen och spara. Layouten anpassar sig automatiskt.
 *
 *  Texterna bygger på föreningens egen beskrivning av verksamheten.
 *  Uppgifter som ännu inte är bekräftade är markerade med
 *  /* PLATSHÅLLARE */ /* och visas med en tydlig markering på webbplatsen.
 * ────────────────────────────────────────────────────────────────
 */

/* ===================== STARTSIDAN ===================== */

export const start = {
  hero: {
    rubrik: "Mer än en\nfotbollsförening.",
    ingress:
      "Svensk Somaliska Fotbollsällskapet är en ideell förening i Nordost. Vi erbjuder läxhjälp, idrott och lovaktiviteter för barn och ungdomar – en mötesplats för gemenskap, utveckling och framtidstro.",
    primarKnapp: { titel: "Vår verksamhet", href: "/verksamhet" },
    sekundarKnapp: { titel: "Läs mer om oss", href: "/om-oss" },
  },

  introduktion: {
    etikett: "Om föreningen",
    rubrik: "Ett socialt engagemang som sträcker sig långt utanför planen",
    stycken: [
      "Svensk Somaliska Fotbollsällskapet är en ideell förening verksam i Nordost med ett starkt socialt engagemang för barn och ungdomar. Vi arbetar för att skapa en trygg, inkluderande och meningsfull fritid där varje individ får möjlighet att utvecklas, känna gemenskap och växa utifrån sina egna förutsättningar.",
      "Även om fotbollen är en viktig del av vår identitet sträcker sig vårt engagemang långt utanför fotbollsplanen. Genom att kombinera utbildning, idrott, sociala aktiviteter och förebyggande ungdomsarbete vill vi bidra till en positiv och hållbar samhällsutveckling.",
    ],
    lank: { titel: "Mer om föreningen", href: "/om-oss" },
  },

  verksamhetTeaser: {
    etikett: "Vår verksamhet",
    rubrik: "Det här gör vi",
    ingress:
      "Verksamheten vilar på fyra delar som hänger ihop: skolarbetet i veckan, idrotten på helgerna, aktiviteterna under loven och den trygga mötesplatsen som binder ihop allt.",
    lank: { titel: "Se hela verksamheten", href: "/verksamhet" },
  },

  /** Veckans fasta hållpunkter – det konkreta en förälder vill veta. */
  veckan: {
    etikett: "Varje vecka",
    rubrik: "Så ser veckan ut",
    ingress:
      "Läxhjälpen är verksamhetens ryggrad. Under helgerna är det idrott och fysisk aktivitet.",
    punkter: [
      {
        nar: "Måndag, tisdag och onsdag",
        vad: "Läxhjälp",
        text: "Stöd med skolarbetet i en lugn studiemiljö, med vuxna som hjälper till.",
      },
      {
        nar: "Helger",
        vad: "Idrott och hälsa",
        text: "Fotboll, inomhusfotboll och andra fysiska aktiviteter.",
      },
      {
        nar: "Skollov",
        vad: "Lovaktiviteter, läger och utflykter",
        text: "Varierade aktiviteter och nya miljöer när skolan är stängd.",
      },
    ],
    notis:
      "Exakta tider och platser bekräftas av föreningen. Hör av dig så berättar vi var och när verksamheten pågår just nu.",
  },

  gemenskap: {
    etikett: "Vårt samhällsuppdrag",
    rubrik: "En bro mellan unga, familjer och samhället",
    stycken: [
      "Vi vill vara en positiv kraft i lokalsamhället och en bro mellan barn, ungdomar, familjer och det övriga samhället. Genom vårt engagemang vill vi stärka ungas känsla av tillhörighet, främja delaktighet och skapa bättre förutsättningar för deras framtid.",
      "Vi ser varje barn och ungdom som en tillgång för samhället. Därför arbetar vi för att uppmuntra deras ambitioner, utveckla deras förmågor och inspirera dem till att göra positiva livsval.",
    ],
    punkter: [
      {
        rubrik: "Trygga mötesplatser",
        text: "Vi arbetar aktivt för att skapa platser där barn och ungdomar känner sig sedda, hörda och delaktiga.",
      },
      {
        rubrik: "Förebyggande arbete",
        text: "Genom meningsfulla fritidsaktiviteter och positiva förebilder vill vi förebygga utanförskap, segregation, social isolering och ungdomskriminalitet.",
      },
      {
        rubrik: "Långsiktigt engagemang",
        text: "Vi är övertygade om att tidiga insatser, utbildning, idrott och stark social gemenskap är viktiga nycklar till en bättre framtid.",
      },
    ],
  },

  partner: {
    etikett: "Samarbeten",
    rubrik: "Vi växer tillsammans med andra",
    ingress:
      "SSFS samarbetar med lokala aktörer, skolor, föreningar och kommunen. Vill ni stötta verksamheten eller samarbeta kring ett projekt – hör av er.",
    lank: { titel: "Kontakta oss om samarbete", href: "/kontakt" },
  },
};

/* ===================== OM OSS ===================== */

export const omOss = {
  rubrik: "Om SSFS",
  ingress:
    "Svensk Somaliska Fotbollsällskapet är en ideell förening verksam i Nordost med ett starkt socialt engagemang för barn och ungdomar. Vi är mer än en fotbollsförening – vi är en mötesplats för gemenskap, utveckling och framtidstro.",

  historia: {
    etikett: "Vilka vi är",
    rubrik: "En förening som ser hela barnet",
    stycken: [
      "Vi arbetar för att skapa en trygg, inkluderande och meningsfull fritid där varje individ får möjlighet att utvecklas, känna gemenskap och växa utifrån sina egna förutsättningar.",
      "Även om fotbollen är en viktig del av vår identitet sträcker sig vårt engagemang långt utanför fotbollsplanen. Genom att kombinera utbildning, idrott, sociala aktiviteter och förebyggande ungdomsarbete vill vi bidra till en positiv och hållbar samhällsutveckling.",
    ],
    notis:
      "Föreningens bildandeår och historik fylls i av styrelsen innan publicering.",
  },

  syfte: {
    etikett: "Vårt samhällsuppdrag",
    rubrik: "Varför föreningen finns",
    text: "Vi vill vara en positiv kraft i lokalsamhället och en bro mellan barn, ungdomar, familjer och det övriga samhället. Vi ser varje barn och ungdom som en tillgång för samhället, och arbetar för att uppmuntra deras ambitioner, utveckla deras förmågor och inspirera dem till att göra positiva livsval.",
  },

  vision: {
    etikett: "Vår vision",
    rubrik: "Dit vi är på väg",
    text: "Ett tryggt, inkluderande och sammanhållet samhälle där alla barn och ungdomar får möjlighet att lyckas i skolan, utvecklas som individer och bli aktiva och ansvarstagande samhällsmedborgare.",
  },

  varderingar: {
    etikett: "Vår värdegrund",
    rubrik: "Vad vi står för",
    ingress:
      "Svensk Somaliska Fotbollsällskapet står för demokrati, jämlikhet, jämställdhet, respekt och alla människors lika värde. Vi tror på ett samhälle där alla barn och ungdomar, oavsett kön, kulturell bakgrund, religion eller ekonomiska förutsättningar, har rätt till en trygg uppväxt och möjlighet att förverkliga sina drömmar.",
    lista: [
      {
        titel: "Trygghet och gemenskap",
        text: "Varje barn ska känna sig sedd, hörd och delaktig hos oss.",
      },
      {
        titel: "Respekt och ömsesidig förståelse",
        text: "Mot varandra, mot ledare och mot alla vi möter i verksamheten.",
      },
      {
        titel: "Jämställdhet och inkludering",
        text: "Verksamheten är öppen oavsett kön, bakgrund, religion eller ekonomi.",
      },
      {
        titel: "Integration och samhällsdelaktighet",
        text: "Vi är en bro mellan unga, familjer och det övriga samhället.",
      },
      {
        titel: "Utbildning och personlig utveckling",
        text: "Skolgången är viktig. Vi stöttar den varje vecka.",
      },
      {
        titel: "Hälsa och meningsfull fritid",
        text: "Fysisk och psykisk hälsa genom idrott och aktiviteter.",
      },
      {
        titel: "Ansvarstagande och framtidstro",
        text: "Vi uppmuntrar ungas ambitioner och tron på den egna framtiden.",
      },
    ],
  },

  styrelse: {
    etikett: "Styrelsen",
    rubrik: "Föreningens styrelse",
    ingress:
      "Styrelsen väljs av medlemmarna på årsmötet och ansvarar för föreningens verksamhet och ekonomi.",
    /* PLATSHÅLLARE: namn och roller fylls i av styrelsen. */
    notis:
      "Styrelsens sammansättning publiceras här när uppgifterna är bekräftade. Kontakta föreningen för frågor om styrelsen eller årsmötet.",
    poster: [
      { roll: "Ordförande", namn: "Namn efterfrågas" },
      { roll: "Vice ordförande", namn: "Namn efterfrågas" },
      { roll: "Kassör", namn: "Namn efterfrågas" },
      { roll: "Sekreterare", namn: "Namn efterfrågas" },
      { roll: "Ledamot", namn: "Namn efterfrågas" },
    ],
  },

  arbete: {
    etikett: "Föreningens arbete",
    rubrik: "Så arbetar vi",
    stycken: [
      "Verksamheten planeras av styrelsen tillsammans med ledarna. Årsmötet är föreningens högsta beslutande organ, och där har varje medlem en röst.",
      "Allt arbete i föreningen är ideellt. Vi söker löpande bidrag och samarbeten för att kunna hålla verksamheten igång året runt och avgifterna låga.",
    ],
  },
};

/* ===================== VERKSAMHET ===================== */

export const verksamhet = {
  rubrik: "Vår verksamhet",
  ingress:
    "Fyra delar som hänger ihop: stöd i skolarbetet, idrott och hälsa, aktiviteter under loven och en trygg mötesplats året runt.",

  notis:
    "Exakta tider, platser och åldersgrupper bekräftas av föreningen. Hör av dig så berättar vi vad som gäller just nu.",

  omraden: [
    {
      id: "laxhjalp",
      etikett: "Läxhjälp",
      rubrik: "Läxhjälp och utbildning",
      text: "Vi erbjuder läxhjälp måndagar, tisdagar och onsdagar för att stödja barn och ungdomar i deras skolgång. Genom vägledning, motivation och en trygg studiemiljö arbetar vi för att stärka elevernas självförtroende, studieresultat och framtidstro.",
      punkter: [
        "Läxhjälp måndag, tisdag och onsdag",
        "Vuxna som hjälper till med skolarbetet",
        "En lugn studiemiljö där det går att koncentrera sig",
      ],
      bild: "laxhjalp" as const,
    },
    {
      id: "idrott",
      etikett: "Idrott och hälsa",
      rubrik: "Idrott och hälsa",
      text: "Under helgerna arrangerar vi fotboll, inomhusfotboll och andra fysiska aktiviteter. Genom idrotten främjar vi fysisk och psykisk hälsa, samarbete, ansvarstagande, disciplin och respekt för andra.",
      punkter: [
        "Fotboll och inomhusfotboll under helgerna",
        "Andra fysiska aktiviteter året runt",
        "Samarbete, disciplin och respekt för andra",
      ],
      bild: "traning" as const,
    },
    {
      id: "lovaktiviteter",
      etikett: "Lov och läger",
      rubrik: "Lovaktiviteter, läger och utflykter",
      text: "Under skolloven erbjuder vi varierande och stimulerande aktiviteter, läger och utflykter. Vi vill ge barn och ungdomar möjlighet att upptäcka nya miljöer, utveckla sina intressen, skapa nya vänskapsrelationer och få positiva upplevelser.",
      punkter: [
        "Aktiviteter under alla skollov",
        "Läger och utflykter till nya miljöer",
        "Nya vänskapsrelationer och positiva upplevelser",
      ],
      bild: "utflykt" as const,
    },
    {
      id: "gemenskap",
      etikett: "Gemenskap",
      rubrik: "Social gemenskap och förebyggande arbete",
      text: "Vi arbetar aktivt för att skapa trygga mötesplatser där barn och ungdomar känner sig sedda, hörda och delaktiga. Genom meningsfulla fritidsaktiviteter, positiva förebilder och ett långsiktigt engagemang vill vi förebygga utanförskap, segregation, social isolering och ungdomskriminalitet.",
      punkter: [
        "Trygga mötesplatser där alla är välkomna",
        "Positiva förebilder och vuxna som finns där",
        "Förebyggande arbete mot utanförskap och kriminalitet",
      ],
      bild: "ledare" as const,
    },
  ],
};

/* ===================== BLI MEDLEM ===================== */

export const bliMedlem = {
  rubrik: "Bli medlem",
  ingress:
    "Medlemskapet ger dig en plats i verksamheten – läxhjälpen, idrotten och allt däremellan. Du behöver ingen tidigare erfarenhet, och du är välkommen att komma och se hur det är innan du bestämmer dig.",

  varfor: {
    etikett: "Varför bli medlem",
    rubrik: "Vad du får",
    lista: [
      {
        titel: "Stöd i skolan varje vecka",
        text: "Läxhjälp tre dagar i veckan, med vuxna som hjälper till och följer hur det går.",
      },
      {
        titel: "Idrott och aktiviteter",
        text: "Fotboll, inomhusfotboll och fysiska aktiviteter under helgerna.",
      },
      {
        titel: "Lov som inte blir tomma",
        text: "Aktiviteter, läger och utflykter när skolan är stängd.",
      },
      {
        titel: "Rösträtt på årsmötet",
        text: "Som medlem är du med och bestämmer vart föreningen ska.",
      },
    ],
  },

  vemKan: {
    etikett: "Vem kan bli medlem",
    rubrik: "Medlemskapet är öppet",
    text: "Alla som delar föreningens värdegrund kan bli medlemmar – oavsett kön, kulturell bakgrund, religion eller ekonomiska förutsättningar. För barn under 18 år ansöker en vårdnadshavare.",
  },

  steg: {
    etikett: "Så går det till",
    rubrik: "Fyra steg till medlemskap",
    lista: [
      {
        titel: "Hör av dig",
        text: "Skicka ett meddelande via kontaktformuläret eller mejla föreningen. Berätta kort vem som vill bli medlem och ungefär vilken ålder.",
      },
      {
        titel: "Kom och se hur det är",
        text: "Du är välkommen att komma på läxhjälpen eller en aktivitet innan du bestämmer dig. Det kostar ingenting.",
      },
      {
        titel: "Fyll i ansökan",
        text: "Vi skickar en medlemsansökan med de uppgifter föreningen behöver. För barn under 18 skriver vårdnadshavare under.",
      },
      {
        titel: "Betala medlemsavgiften",
        text: "När avgiften är betald är medlemskapet klart.",
      },
    ],
  },

  avgift: {
    etikett: "Medlemsavgift",
    rubrik: "Avgifter",
    /* PLATSHÅLLARE: faktiska avgifter fastställs av årsmötet. */
    notis:
      "Medlemsavgiften för kommande år fastställs av årsmötet och publiceras här så snart beslutet är fattat. Kontakta föreningen för aktuella uppgifter.",
    stod:
      "Ingen ska behöva avstå av ekonomiska skäl. Hör av er till styrelsen om avgiften är ett hinder, så hittar vi en lösning tillsammans.",
  },

  handling: {
    rubrik: "Redo att börja?",
    text: "Skicka ett meddelande så hör vi av oss med tider och nästa steg.",
    knapp: { titel: "Kontakta oss", href: "/kontakt" },
  },
};

/* ===================== KONTAKT ===================== */

export const kontakt = {
  rubrik: "Kontakta oss",
  ingress:
    "Har du en fråga om läxhjälpen, aktiviteterna, medlemskap eller samarbete? Skriv till oss så svarar vi så snart vi kan. Föreningen drivs ideellt, så svaret kan dröja någon dag.",
  formularRubrik: "Skicka ett meddelande",
  uppgifterRubrik: "Föreningens uppgifter",
};
