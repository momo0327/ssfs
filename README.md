# SSFS — Somaliska Svenska Fotbollssällskapet

Webbplats för föreningen SSFS. Byggd med Next.js, TypeScript och Tailwind CSS.

Språket på webbplatsen är svenska. Koden är förberedd för att fler språk ska
kunna läggas till senare.

---

## Kom igång

```bash
npm install
cp .env.example .env.local   # fyll i värdena, se nedan
npm run dev                  # http://localhost:3000
```

Andra kommandon:

```bash
npm run build    # bygger för produktion
npm start        # kör den byggda versionen
npm run lint     # kodgranskning
```

---

## Uppdatera innehållet

All text, alla bilder och alla föreningsuppgifter ligger i mappen `content/`.
Du behöver inte kunna programmera för att ändra dem – öppna filen, ändra texten
mellan citattecknen och spara.

| Fil | Vad du ändrar där |
|---|---|
| `content/forening.ts` | E-post, telefon, adress, organisationsnummer, bankgiro, Swish, sociala medier |
| `content/sidor.ts` | All text på startsidan, Om oss, Verksamhet, Bli medlem och Kontakt |
| `content/nyheter.ts` | Nyhetsartiklar |
| `content/bilder.ts` | Alla bilder på webbplatsen |
| `content/navigation.ts` | Menyns och sidfotens länkar |

### Lägga upp en nyhet

Öppna `content/nyheter.ts`, kopiera ett helt block (från `{` till `},`) och
klistra in det **överst** i listan. Ändra sedan:

```ts
{
  slug: "nytt-lag-startar",            // adressen: små bokstäver, bindestreck
  titel: "Nytt lag startar i höst",
  datum: "2026-12-07",                 // åååå-mm-dd
  ingress: "En eller två meningar som sammanfattar nyheten.",
  bild: "traning",                     // ett namn ur content/bilder.ts
  kategori: "Föreningsnytt",           // Föreningsnytt | Match | Evenemang | Verksamhet
  text: `Första stycket.

## En mellanrubrik

Nästa stycke. Tom rad mellan styckena.`,
},
```

Spara filen. Nyheten syns direkt på `/nyheter` och på startsidan, och får en
egen sida. Nyheter sorteras automatiskt med den senaste först.

### Byta ut en bild mot föreningens egen

1. Lägg bildfilen i `public/img/`, till exempel `traning-angered.jpg`
2. Öppna `content/bilder.ts` och ändra raden till `src: "/img/traning-angered.jpg"`
3. Ta bort raden `foto: { ... }` — fotografkrediten behövs inte för egna bilder
4. Skriv en beskrivande `alt`-text på svenska

Beskärning, bildstorlekar och laddning sköts automatiskt.

### Platshållare

Uppgifter som ännu inte är bekräftade visas med en tydlig markering
*(ej bekräftad)* på webbplatsen. De är märkta med `platshallare: true` i
`content/forening.ts`, eller med kommentaren `PLATSHÅLLARE` i `content/sidor.ts`.

**Gå igenom alla platshållare innan webbplatsen publiceras.** Sätt
`platshallare: false` när uppgiften är bekräftad, så försvinner markeringen.

Det här behöver styrelsen fylla i:

- [ ] E-postadress, telefonnummer och postadress
- [ ] Organisationsnummer
- [ ] Bankgiro och Swish
- [ ] Föreningens historia och bildandeår (`content/sidor.ts` → `omOss.historia`)
- [ ] Styrelsens namn och roller (`content/sidor.ts` → `omOss.styrelse`)
- [ ] Medlemsavgifter när årsmötet fastställt dem
- [ ] Träningstider och åldersgrupper
- [ ] Länkar till Facebook och Instagram
- [ ] Ersätt exempelnyheterna i `content/nyheter.ts` med riktiga nyheter
- [ ] Granska integritetspolicyn

---

## Kontaktformuläret

Formuläret på `/kontakt` skickar e-post via [Resend](https://resend.com).
Gratisnivån räcker gott för en förening: 3 000 mejl i månaden, högst 100 om
dagen, utan att något kort behöver kopplas.

**Formuläret påstår aldrig att ett meddelande skickats om e-posttjänsten inte
är konfigurerad.** Är nycklarna inte satta svarar det med ett tydligt felmeddelande
och ber besökaren mejla föreningen direkt. Resend rapporterar dessutom avvisade
utskick i svaret i stället för att kasta ett fel, så koden kontrollerar svaret
innan den bekräftar något för besökaren.

### Så kopplar du på e-post

1. Skapa ett konto på [resend.com](https://resend.com)
2. Verifiera avsändaren under **Domains**. Har föreningen en egen domän
   läggs den till där, vilket ger bäst leveranssäkerhet. Medan ni provar går
   Resends egen testadress `onboarding@resend.dev` att använda som avsändare
   utan någon domän alls.
3. Skapa en API-nyckel under **API Keys** med behörigheten **Sending access**.
   Nyckeln visas bara en gång.
4. Fyll i `.env.local`:

```env
RESEND_API_KEY="re_...."
KONTAKT_MOTTAGARE="styrelsen@ssfs.se"
KONTAKT_AVSANDARE="webbformular@ssfs.se"
NEXT_PUBLIC_SITE_URL="https://svensksomaliskfs.se"
```

`KONTAKT_AVSANDARE` måste tillhöra en domän som är verifierad i Resend,
annars avvisas utskicket. Flera mottagare separeras med komma.

Samma variabler behöver läggas in i Vercel under
**Settings → Environment Variables**, annars fungerar formuläret bara lokalt.

> **Lägg aldrig `.env.local` i Git och dela den aldrig.** Den är redan
> undantagen i `.gitignore`.

### Skydd i formuläret

- Validering både i webbläsaren och på servern, med samma regler
- Dolt fält (honungsfälla) som bara robotar fyller i
- Tidskontroll som stoppar inskick som sker orimligt snabbt
- Högst 5 meddelanden per IP-adress och timme
- Svar på svenska vid alla fel
- Uppgifterna sparas inte någonstans på webbplatsen – de skickas som e-post

---

## Publicera webbplatsen

Enklast via [Vercel](https://vercel.com), som har en gratisnivå:

1. Koppla GitHub-förrådet till Vercel
2. Lägg in miljövariablerna under **Settings → Environment Variables**
   (samma som i `.env.local`)
3. Vercel bygger och publicerar automatiskt vid varje ändring i `main`

Sätt `NEXT_PUBLIC_SITE_URL` till den riktiga adressen, annars pekar sitemap
och metadata fel.

---

## Så är projektet uppbyggt

```
app/                  sidor och adresser
  api/kontakt/        serverkod som skickar kontaktmejlet
  nyheter/[slug]/     en sida per nyhet
components/           återanvändbara byggdelar
content/              ← all text, alla bilder, alla uppgifter
lib/                  hjälpfunktioner och valideringsregler
public/img/           föreningens egna bilder läggs här
```

### Designsystem

Färger, typografi, knappar och avstånd är definierade på ett enda ställe:
`app/globals.css`. Ändra en färg där och den ändras på hela webbplatsen.

| | |
|---|---|
| `--color-djup` `#0D1B33` | mörk marinblå bottenfärg |
| `--color-kalk` `#F7F7F4` | sidans ljusa bakgrund |
| `--color-himmel` `#1178BE` | accentfärg, länkar och knappar |
| `--color-sol` `#C98D1C` | markering av platshållare |
| `--color-marin` `#263C5C` | linjer på mörk botten |

Typsnittet är **Archivo**, ett variabelt typsnitt. Rubriker använder en bredare
skärning av samma typsnitt, vilket ger webbplatsen sin karaktär utan att en
extra typsnittsfil behöver laddas.

---

## Tillgänglighet

Webbplatsen är byggd mot WCAG 2.2 AA:

- Semantisk HTML och korrekt rubriknivåordning
- Hela webbplatsen går att använda med tangentbord
- Synlig fokusmarkering
- "Hoppa till innehållet"-länk först på sidan
- Mobilmenyn håller kvar fokus och stängs med Escape
- Formulärfel kopplas till rätt fält och läses upp av skärmläsare
- Alla bilder har beskrivande alt-text på svenska
- Respekterar `prefers-reduced-motion`

---

## Bilder och upphovsrätt

Föreningens egna foton ligger i `public/img/` och är nedskalade till högst
1600 pixlar så att sidorna laddar snabbt.

Föreningen har bekräftat att bilderna får publiceras på webben.

Bilderna föreställer identifierbara barn och ungdomar. Ett samtycke kan tas
tillbaka: behöver en bild tas bort räcker det att byta ut raden i
`content/bilder.ts` – se instruktionen överst i den filen – och ta bort
filen ur `public/img/`.

Flaggan `ANVAND_EGNA_FOTON` överst i `content/bilder.ts` styr vilka bilder
webbplatsen visar. Den är `true`, alltså föreningens egna foton. Sätts den
till `false` visas tillfälliga Unsplash-bilder i stället, utan att något
annat behöver ändras.

Logotypen (`public/img/ssfs-logotyp.png`) innehåller inga personuppgifter och
publiceras som vanligt. Den används både i sidhuvudet, sidfoten och som
webbplatsens ikon i webbläsarfliken.
