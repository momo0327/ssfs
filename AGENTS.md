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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
