# SSFS webbplats – uppgifter som saknas och vad som återstår

Uppdaterad 22 december 2026

Webbplatsen ligger live på ssfs-six.vercel.app med föreningens egna bilder
och text. Det som återstår är uppgifter som bara styrelsen kan lämna, samt
att koppla på e-posttjänsten så att kontaktformuläret fungerar.

Uppgifter som ännu inte är bekräftade visas med en tydlig markering på
webbplatsen – de är alltså inte gissade, men de syns för besökaren som
ofullständiga.

---

## Om ni bara hinner med tre saker

1. **E-postadressen.** Utan den vet ingen vart de ska vända sig.
2. **Resend-kontot enligt avsnitt 4.** Då börjar kontaktformuläret fungera på riktigt.
3. **Tider och platser för läxhjälpen.** Det är det föräldrar faktiskt söker efter.

Resten kan fyllas på efter hand. Skicka uppgifterna i vilken form som helst –
en lista i ett mejl räcker.

---

## 1. Kontaktuppgifter

Dessa visas idag med påhittade exempelvärden och en markering "(ej bekräftad)".
De syns i sidfoten på varje sida och på kontaktsidan.

| Uppgift | Visas just nu som | Behövs |
| --- | --- | --- |
| E-postadress | info@ssfs.se | Den adress föreningen faktiskt läser. Hit skickas också kontaktformuläret. |
| Telefonnummer | 070-000 00 00 | Ett nummer som besökare får ringa. Vill ni inte ha ut ett nummer publikt kan fältet tas bort helt. |
| Gatuadress | Föreningsgatan 1 | Behövs bara om ni vill att besökare ska kunna komma dit. Annars räcker ort. |
| Postnummer och ort | 424 00 Göteborg | Stämmer orten? Står idag Göteborg. |
| Område | Nordost | Hämtat från er egen text. Säg till om det ska stå något annat. |

E-postadressen är den viktigaste – utan den vet besökaren inte vart de ska
vända sig, och kontaktformuläret har ingen mottagare.

---

## 2. Föreningsuppgifter

| Uppgift | Visas just nu som | Kommentar |
| --- | --- | --- |
| Organisationsnummer | 000000-0000 | Står i sidfoten. Visar att föreningen är en registrerad ideell förening, vilket många bidragsgivare och samarbetspartners tittar efter. |
| Bankgiro | 000-0000 | Behövs bara om ni vill ta emot medlemsavgifter eller gåvor via bankgiro. |
| Swish | 123 000 00 00 | Samma sak. Har ni inget föreningsswish kan fältet tas bort. |
| Grundat år | tomt | Används i texten om föreningens historia på Om oss. |
| Facebook | länk saknas | Länken går idag till facebook.com utan sida. Finns ingen sida tas ikonen bort. |
| Instagram | länk saknas | Samma sak. |

Om föreningen inte har bankgiro, Swish eller sociala medier är det inget
problem – säg bara till, så tas fälten bort i stället för att stå tomma.

---

## 3. Innehåll som styrelsen behöver bekräfta

På fyra ställen står det idag en ruta som talar om att uppgiften inte är
bekräftad än. Inget är påhittat, men rutorna bör försvinna innan webbplatsen
sprids bredare.

**Om oss – historia.** Vilket år bildades föreningen, och av vilka? Gärna
några meningar om hur den startade.

**Om oss – styrelsen.** Namn och roller på styrelsens ledamöter. Tänk på att
namn på privatpersoner publiceras offentligt – fråga var och en först. Ett
alternativ är att bara skriva roller, till exempel "ordförande" med en
e-postadress.

**Bli medlem – medlemsavgift.** Vad kostar medlemskapet, och finns det olika
avgifter för barn, vuxna eller familj? Står idag att avgiften fastställs av
årsmötet.

**Verksamhet och startsidan – tider och platser.** Exakta tider, platser och
åldersgrupper för läxhjälpen och idrotten. Just nu står bara "måndagar,
tisdagar och onsdagar" respektive "helger", vilket kommer från er egen text.

Det sista är det mest praktiska för besökaren: en förälder som vill skicka
sitt barn på läxhjälp behöver veta vilken tid och vilken lokal.

---

## 4. E-post – få kontaktformuläret att fungera

Kontaktformuläret är färdigbyggt men inte påkopplat. Skickar man ett
meddelande idag får man svaret att formuläret inte är färdigkopplat än, med
en uppmaning att mejla föreningen direkt. Det är med flit: formuläret visar
hellre ett ärligt felmeddelande än en falsk bekräftelse på ett meddelande som
aldrig kom fram.

Webbplatsen använder **Resend** för att skicka mejlen. Gratisnivån räcker
gott för en förening: 3 000 mejl i månaden, högst 100 om dagen, och inget
betalkort behöver kopplas. Ett kontaktformulär på en föreningswebbplats
kommer inte i närheten av den gränsen.

(Tidigare stod det SendGrid här. SendGrid tog bort sin gratisnivå i maj 2025
– där finns numera bara en 60-dagars provperiod, därefter kostar det från
cirka 20 dollar i månaden. Därför bytte vi till Resend, som har en riktig
gratisnivå.)

### Steg för steg

1. Skapa ett konto på resend.com. Inget betalkort behövs.
2. Verifiera avsändaren under Domains. Har föreningen en egen domän läggs
   den till där. Vill ni bara komma igång går Resends testadress
   onboarding@resend.dev att använda som avsändare utan någon domän alls.
3. Skapa en API-nyckel under API Keys med behörigheten "Sending access".
   Nyckeln visas bara en gång.
4. Lägg in tre värden i Vercel under Settings → Environment Variables.
5. Säg till, så skickas ett riktigt testmeddelande för att kontrollera att
   det kommer fram.

### Status: formuläret fungerar

Kontot är upplagt och ett testmeddelande har kommit fram. Två saker
återstår innan webbplatsen sprids bredare:

**Mottagaradressen.** Meddelandena går just nu till en privat adress som
användes vid testet. Den ska bytas mot föreningens egen adress, annars
hamnar besökarnas frågor hos fel person. Flera mottagare kan anges med
komma emellan.

**Avsändaradressen.** Just nu används Resends delade testadress
onboarding@resend.dev. Den fungerade för testet, men den delas med alla
andra som provar tjänsten, vilket gör att mejlen ofta hamnar i skräpposten.
Resend tillåter dessutom bara att testadressen skickar till kontots egen
adress – byter ni mottagare utan att först verifiera en domän slutar
utskicken att komma fram.

Rätt ordning är därför:

1. Föreningen skaffar en egen domän, till exempel ssfs.se
2. Domänen läggs till i Resend under Domains, med de DNS-poster som visas
3. KONTAKT_AVSANDARE ändras till exempelvis webbformular@ssfs.se
4. KONTAKT_MOTTAGARE ändras till föreningens egen adress

Allt fyra ändras i Vercel under Settings → Environment Variables. Ingen
kod behöver röras.

### De tre värdena

| Namn | Vad det ska innehålla |
| --- | --- |
| RESEND_API_KEY | API-nyckeln från steg 3. Börjar med re_. |
| KONTAKT_MOTTAGARE | Adressen dit meddelandena ska skickas, alltså föreningens egen e-post. |
| KONTAKT_AVSANDARE | Avsändaradressen. Måste tillhöra en domän som är verifierad i Resend, eller vara onboarding@resend.dev. |

API-nyckeln är ett lösenord. Skicka den aldrig i chatt, mejl eller sms – lägg
in den direkt i Vercel.

Svarar man på mejlet går svaret till den som fyllde i formuläret.

Om föreningen senare växer ur gratisnivån: registrerade ideella föreningar
kan ansöka om 50 procent rabatt på Resends betalplaner.

## 5. Övrigt att ta ställning till

**Egen domän.** Adressen är idag ssfs-six.vercel.app. En egen adress, till
exempel ssfs.se, kostar några hundralappar om året och ger ett mer etablerat
intryck – särskilt mot kommunen och möjliga samarbetspartners.

**Bilderna och samtycket.** Webbplatsen använder nu föreningens egna foton,
enligt ert godkännande. Två saker är värda att veta: bilderna föreställer
identifierbara barn, och de ligger i ett öppet kodarkiv på GitHub. Tas en bild
bort från webbplatsen senare kan kopior redan ha hämtats av andra. Behöver en
enskild bild tas bort går det snabbt – säg bara vilken.

**Startsidans toppbild** är en köpfri bild från Unsplash, inte er egen, och är
krediterad i hörnet. Den kan när som helst bytas mot ett eget foto.

**Nyheterna.** De tre nyheterna på webbplatsen är skrivna som exempel utifrån
er verksamhet: läxhjälpen, lovaktiviteter och att ni söker fler ledare. De
innehåller inga påhittade datum eller namn, men bör läsas igenom och ersättas
med riktiga nyheter när det finns något att berätta.
