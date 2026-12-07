/**
 * ────────────────────────────────────────────────────────────────
 *  SIDINNEHÅLL
 * ────────────────────────────────────────────────────────────────
 *  All text på webbplatsens sidor finns här. Ändra texten mellan
 *  citattecknen och spara. Layouten anpassar sig automatiskt.
 *
 *  ⚠️  Texter markerade med  /* PLATSHÅLLARE */ /* måste granskas och
 *  bekräftas av styrelsen innan webbplatsen publiceras.
 * ────────────────────────────────────────────────────────────────
 */

/* ===================== STARTSIDAN ===================== */

export const start = {
  hero: {
    rubrik: "Fotboll för alla,\nhela året,\nhela stan.",
    ingress:
      "Somaliska Svenska Fotbollssällskapet är en ideell förening som samlar barn, ungdomar och vuxna kring fotbollen. Hos oss spelar det ingen roll var du kommer ifrån – det spelar roll att du kommer.",
    primarKnapp: { titel: "Bli medlem", href: "/bli-medlem" },
    sekundarKnapp: { titel: "Läs mer om oss", href: "/om-oss" },
  },

  introduktion: {
    etikett: "Vilka vi är",
    rubrik: "En förening byggd av dem som spelar i den",
    stycken: [
      "SSFS startade som en samling spelare som ville ha någonstans att spela – och som insåg att det behövdes mer än en plan. Idag är vi en förening med träningar, lag och en styrelse som drivs helt av medlemmarnas eget arbete.",
      "Vi tror att fotbollen gör mest nytta när den är tillgänglig. Därför håller vi avgifterna låga, lånar ut utrustning till den som behöver och ser till att det alltid finns en vuxen på plats som kan svenska, somaliska eller bådadera.",
    ],
    lank: { titel: "Mer om föreningen", href: "/om-oss" },
  },

  verksamhetTeaser: {
    etikett: "Verksamhet",
    rubrik: "Det här gör vi",
    ingress:
      "Verksamheten bygger på regelbundna träningar och på att det ska vara lätt att komma igång – oavsett om du har spelat i tio år eller aldrig provat.",
    lank: { titel: "Se hela verksamheten", href: "/verksamhet" },
  },

  gemenskap: {
    etikett: "Gemenskap",
    rubrik: "Planen är den enklaste vägen in i ett sammanhang",
    stycken: [
      "För många av våra medlemmar är träningen veckans fasta punkt. Det är där man lär känna folk, övar svenska utan att tänka på det och får vuxna omkring sig som bryr sig om hur det går i skolan.",
      "Föreningen är öppen för alla oavsett bakgrund, kön eller tidigare erfarenhet. Vi arbetar aktivt mot diskriminering, och alla ledare följer föreningens uppförandekod.",
    ],
    punkter: [
      {
        rubrik: "Språk som inte stänger ute",
        text: "Ledare och styrelse talar både svenska och somaliska. Föräldrar ska kunna ställa sina frågor på det språk de är trygga med.",
      },
      {
        rubrik: "Låga trösklar",
        text: "Vi lånar ut skor och utrustning, och ingen ska behöva avstå från att spela på grund av avgiften. Hör av er till styrelsen.",
      },
      {
        rubrik: "Föräldrar är med",
        text: "Föreningen drivs av medlemmarna. Den som vill hjälpa till med körning, kiosk eller kansli är välkommen – det krävs ingen fotbollsbakgrund.",
      },
    ],
  },

  partner: {
    etikett: "Samarbeten",
    rubrik: "Vi växer tillsammans med andra",
    ingress:
      "SSFS samarbetar med lokala aktörer, föreningar och kommunen. Vill ni stötta verksamheten eller samarbeta kring ett projekt – hör av er.",
    /* PLATSHÅLLARE: lägg till bekräftade samarbetspartners i content/partners.ts */
    lank: { titel: "Kontakta oss om samarbete", href: "/kontakt" },
  },
};

/* ===================== OM OSS ===================== */

export const omOss = {
  rubrik: "Om SSFS",
  ingress:
    "Somaliska Svenska Fotbollssällskapet är en ideell förening. Vi finns för att fotbollen ska vara tillgänglig för alla som vill spela – och för att det som byggs runt planen är minst lika viktigt som det som händer på den.",

  historia: {
    etikett: "Vår historia",
    rubrik: "Det började med en plan och ett behov",
    stycken: [
      /* PLATSHÅLLARE: ersätt med föreningens egen historia. */
      "Föreningen bildades av spelare och föräldrar som ville skapa ett självklart sammanhang för fotboll i närområdet. Från början handlade det om att få ihop tillräckligt många för en match. Efter hand växte det till organiserade träningar, lag och en styrelse.",
      "Sedan dess har föreningen vuxit, men grundtanken är densamma: en plats där alla får plats, där ledarna känner spelarna vid namn och där det finns vuxna att prata med också när det inte handlar om fotboll.",
    ],
    notis:
      "Texten ovan är en preliminär beskrivning. Styrelsen fyller i föreningens faktiska historia, bildandeår och milstolpar innan publicering.",
  },

  syfte: {
    etikett: "Vårt syfte",
    rubrik: "Varför föreningen finns",
    text: "SSFS ska erbjuda meningsfull fritid genom fotboll, stärka gemenskapen mellan människor med olika bakgrund och vara en trygg plats för barn och unga. Föreningen är partipolitiskt och religiöst obunden.",
  },

  vision: {
    etikett: "Vår vision",
    rubrik: "Dit vi är på väg",
    text: "Att vara en självklar förening i närområdet – med verksamhet året runt, egna utbildade ledare och en gemenskap som sträcker sig långt utanför planen.",
  },

  varderingar: {
    etikett: "Våra värderingar",
    rubrik: "Vad vi håller fast vid",
    lista: [
      {
        titel: "Alla får plats",
        text: "Föreningen är öppen oavsett bakgrund, kön, religion eller tidigare erfarenhet. Ekonomi ska inte avgöra vem som får spela.",
      },
      {
        titel: "Respekt i varje möte",
        text: "Mot medspelare, motståndare, domare och ledare. Uppförandekoden gäller alla i föreningen, även på sidlinjen.",
      },
      {
        titel: "Glädjen först",
        text: "Vi utvecklar spelare, men resultatet är aldrig viktigare än att det är roligt att komma på träningen.",
      },
      {
        titel: "Vi gör det tillsammans",
        text: "Föreningen drivs ideellt. Allt som fungerar fungerar för att medlemmar lägger sin tid på det.",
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
      "Allt arbete i föreningen är ideellt. Vi söker löpande bidrag och samarbeten för att kunna hålla avgifterna låga och verksamheten igång året runt.",
    ],
  },
};

/* ===================== VERKSAMHET ===================== */

export const verksamhet = {
  rubrik: "Verksamhet",
  ingress:
    "Fotbollen är kärnan, men verksamheten är bredare än så. Här är det föreningen gör – och hur du tar dig in i den.",

  notis:
    "Tider, platser och åldersgrupper nedan är preliminära och bekräftas av styrelsen. Hör av dig till föreningen för aktuellt träningsschema.",

  omraden: [
    {
      id: "fotboll",
      etikett: "Fotboll",
      rubrik: "Fotbollen",
      text: "Föreningens lag tränar och spelar regelbundet. Vi har plats för både dig som spelat länge och dig som precis börjat – det viktigaste är att du dyker upp.",
      punkter: [
        "Lagträning under ledning av föreningens ledare",
        "Seriespel och matcher under säsongen",
        "Plats för nya spelare löpande under året",
      ],
      bild: "ungdomsmatch" as const,
    },
    {
      id: "barn-och-ungdom",
      etikett: "Barn och ungdom",
      rubrik: "Barn- och ungdomsverksamhet",
      text: "Barn- och ungdomsverksamheten är föreningens viktigaste uppgift. Här lär sig spelarna fotboll, men också att passa tider, ta ansvar och hålla ihop som lag.",
      punkter: [
        "Träning i åldersindelade grupper",
        "Utbildade ledare som känner varje spelare",
        "Utrustning att låna för den som behöver",
      ],
      bild: "tranare" as const,
    },
    {
      id: "traningar",
      etikett: "Träningar",
      rubrik: "Träningar",
      text: "Träningarna hålls regelbundet under veckan. Nya spelare är välkomna att komma och prova innan de bestämmer sig för medlemskap.",
      punkter: [
        "Fasta träningstider under säsongen",
        "Prova på utan kostnad innan du blir medlem",
        "Ta med vattenflaska och skor – resten löser vi",
      ],
      bild: "traning" as const,
    },
    {
      id: "turneringar",
      etikett: "Turneringar",
      rubrik: "Turneringar",
      text: "Föreningen deltar i turneringar och cuper. Det är där säsongens arbete sätts på prov – och där laget blir ett lag på riktigt.",
      punkter: [
        "Deltagande i lokala och regionala turneringar",
        "Gemensamma resor med lag och ledare",
        "Föräldrar och syskon är alltid välkomna att heja",
      ],
      bild: "turnering" as const,
    },
    {
      id: "evenemang",
      etikett: "Evenemang",
      rubrik: "Evenemang",
      text: "Vid sidan av fotbollen arrangerar föreningen träffar, årsmöte och tillfällen där medlemmar och familjer möts utanför planen.",
      punkter: [
        "Årsmöte och medlemsträffar",
        "Säsongsavslutningar och gemensamma aktiviteter",
        "Samarbeten med lokala aktörer i området",
      ],
      bild: "samling" as const,
    },
    {
      id: "gemenskap",
      etikett: "Gemenskap och integration",
      rubrik: "Gemenskap och integration",
      text: "Föreningen är för många den första platsen där man lär känna folk utanför skolan eller familjen. Vi tar det ansvaret på allvar.",
      punkter: [
        "Ledare som talar både svenska och somaliska",
        "Stöd till familjer som är nya i föreningslivet",
        "Aktivt arbete mot diskriminering och utanförskap",
      ],
      bild: "barnOchUngdom" as const,
    },
  ],
};

/* ===================== BLI MEDLEM ===================== */

export const bliMedlem = {
  rubrik: "Bli medlem",
  ingress:
    "Medlemskapet ger dig en plats i laget, på träningarna och i föreningen. Du behöver inte ha spelat förut – och du behöver inte bestämma dig innan du har provat.",

  varfor: {
    etikett: "Varför bli medlem",
    rubrik: "Vad du får",
    lista: [
      {
        titel: "Träning varje vecka",
        text: "Regelbunden träning med ledare som ser dig, oavsett nivå.",
      },
      {
        titel: "Ett lag att tillhöra",
        text: "Matcher, turneringar och människor som räknar med att du kommer.",
      },
      {
        titel: "Rösträtt på årsmötet",
        text: "Som medlem är du med och bestämmer vart föreningen ska.",
      },
      {
        titel: "Försäkring under verksamheten",
        text: "Medlemmar omfattas av idrottens försäkringsskydd vid föreningens aktiviteter.",
      },
    ],
  },

  vemKan: {
    etikett: "Vem kan bli medlem",
    rubrik: "Medlemskapet är öppet",
    text: "Alla som delar föreningens värderingar kan bli medlemmar – barn, ungdomar och vuxna, oavsett bakgrund, kön eller tidigare erfarenhet av fotboll. För barn under 18 år ansöker en vårdnadshavare.",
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
        titel: "Kom och prova",
        text: "Du får komma på träning och prova innan du bestämmer dig. Det kostar ingenting.",
      },
      {
        titel: "Fyll i ansökan",
        text: "Vi skickar en medlemsansökan med de uppgifter föreningen behöver. För barn under 18 skriver vårdnadshavare under.",
      },
      {
        titel: "Betala medlemsavgiften",
        text: "När avgiften är betald är medlemskapet klart och försäkringen gäller.",
      },
    ],
  },

  avgift: {
    etikett: "Medlemsavgift",
    rubrik: "Avgifter",
    /* PLATSHÅLLARE: faktiska avgifter fastställs av årsmötet. */
    notis:
      "Medlemsavgiften för kommande säsong fastställs av årsmötet och publiceras här så snart beslutet är fattat. Kontakta föreningen för aktuella uppgifter.",
    stod:
      "Ingen ska behöva avstå från att spela av ekonomiska skäl. Hör av er till styrelsen om avgiften är ett hinder, så hittar vi en lösning tillsammans.",
  },

  handling: {
    rubrik: "Redo att börja?",
    text: "Skicka ett meddelande så hör vi av oss med träningstider och nästa steg.",
    knapp: { titel: "Kontakta oss", href: "/kontakt" },
  },
};

/* ===================== KONTAKT ===================== */

export const kontakt = {
  rubrik: "Kontakta oss",
  ingress:
    "Har du en fråga om medlemskap, träningar eller samarbete? Skriv till oss så svarar vi så snart vi kan. Föreningen drivs ideellt, så svaret kan dröja någon dag.",
  formularRubrik: "Skicka ett meddelande",
  uppgifterRubrik: "Föreningens uppgifter",
};
