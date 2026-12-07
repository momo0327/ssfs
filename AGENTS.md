# SSFS – anteckningar för utveckling

## Grundprinciper

- **Språket är svenska.** All text som besökaren ser skrivs på naturlig,
  professionell svenska. Även kod, variabelnamn och kommentarer är på svenska,
  så att den som tar över projektet känner igen sig.
- **Innehåll är skilt från presentation.** All text, alla bilder och alla
  föreningsuppgifter ligger i `content/`. Lägg aldrig text direkt i en komponent.
- **Hitta aldrig på fakta om föreningen.** Historia, avgifter, namn, statistik,
  kontaktuppgifter och samarbeten får bara publiceras om de är bekräftade.
  Saknas uppgiften används en tydlig platshållare (`<Platshallare>` eller
  `<PlatshallarNotis>`), aldrig en gissning.
- **Formuläret ljuger inte.** Kontaktformuläret får aldrig visa en bekräftelse
  om e-posten inte faktiskt skickades.

## Designsystemet

Allt är definierat i `app/globals.css` under `@theme` och `@layer components`.
Använd de befintliga klasserna i stället för att hitta på nya färger eller
storlekar i enskilda komponenter.

- Typografi: `.t-hero`, `.t-sidrubrik`, `.t-rubrik`, `.t-underrubrik`,
  `.t-ingress`, `.t-brod`, `.t-liten`
- Knappar: `.knapp` + `.knapp-primar` / `.knapp-sekundar` / `.knapp-ljus` /
  `.knapp-kontur-ljus`
- Struktur: `.ram` (sidbredd), `.matt` (läsbar radlängd), `.markor`
  (kritstrecket som inleder varje sektion), `.pa-morkt` (mörkt parti)

Medvetna val som inte ska ändras utan anledning:

- Radier är små (2–3 px). Inga pillerformade knappar, inga runda kort överallt.
- Inga skuggor och inga dekorativa toningar. Toning används bara för att göra
  text läsbar ovanpå foto.
- Rörelse används sparsamt: en enda introduktion på startsidan, i övrigt bara
  när något faktiskt förändras (meny öppnas, formulär skickas).
- Bilder är dokumentära. Samma bild ska inte återkomma i flera sektioner.

## Tillgänglighet

Nya sidor och komponenter ska uppfylla WCAG 2.2 AA: semantisk HTML, logisk
rubriknivåordning, tangentbordsnavigering, synlig fokusmarkering och
formulärfel som kopplas till rätt fält med `aria-describedby`.

## Visuell granskning

```bash
node .screens/shot.mjs "/,/om-oss,/verksamhet" desktop,tablet,mobile
```

Skärmbilderna hamnar i `.screens/` och läggs inte i versionshantering.
Granska alltid resultatet visuellt – inte bara koden.
