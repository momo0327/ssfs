import type { Metadata } from "next";
import { forening } from "@/content/forening";
import { Sektion } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";
import { Platshallare, PlatshallarNotis } from "@/components/Platshallare";

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description:
    "Så hanterar SSFS personuppgifter enligt dataskyddsförordningen (GDPR).",
  robots: { index: true, follow: true },
};

export default function IntegritetsSida() {
  return (
    <>
      <Sidtopp
        rubrik="Integritetspolicy"
        ingress="Så hanterar föreningen de personuppgifter du lämnar till oss, och vilka rättigheter du har enligt dataskyddsförordningen (GDPR)."
      />

      <Sektion>
        <div className="ram">
          <div className="matt-bred space-y-10">
            <Avsnitt rubrik="Vem ansvarar för uppgifterna?">
              <p>
                {forening.namn} är personuppgiftsansvarig för de uppgifter som
                samlas in via den här webbplatsen. Du når oss på{" "}
                {forening.epostPlatshallare ? (
                  <Platshallare>{forening.epost}</Platshallare>
                ) : (
                  <a href={`mailto:${forening.epost}`} className="lank">
                    {forening.epost}
                  </a>
                )}
                .
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Vilka uppgifter samlas in?">
              <p>
                När du skickar ett meddelande via kontaktformuläret lämnar du
                ditt namn, din e-postadress, eventuellt telefonnummer, ett ämne
                och själva meddelandet. Vi samlar inte in några andra uppgifter
                om dig via webbplatsen.
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Varför behandlar vi uppgifterna?">
              <p>
                Uppgifterna används uteslutande för att kunna läsa och svara på
                ditt meddelande. Den rättsliga grunden är ditt samtycke, som du
                lämnar när du kryssar i rutan i formuläret.
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Hur länge sparas uppgifterna?">
              <p>
                Meddelandet skickas som e-post till föreningens adress och
                sparas i föreningens e-postkonto. Vi gallrar meddelanden som
                inte längre behövs. Webbplatsen sparar inga meddelanden i någon
                egen databas.
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Vilka får ta del av uppgifterna?">
              <p>
                Uppgifterna läses av styrelsen och av de personer i föreningen
                som behöver dem för att kunna svara. Vi säljer eller lämnar
                aldrig ut uppgifter till någon annan.
              </p>
              <p>
                För att kunna skicka e-posten anlitar vi en teknisk leverantör
                som behandlar uppgifterna för vår räkning. Leverantören får bara
                använda uppgifterna för att leverera meddelandet.
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Kakor">
              <p>
                Webbplatsen använder inga kakor för analys, spårning eller
                marknadsföring. Vi har ingen besöksstatistik som kan kopplas
                till dig som person.
              </p>
            </Avsnitt>

            <Avsnitt rubrik="Dina rättigheter">
              <p>
                Du har rätt att begära ett utdrag över de uppgifter vi har om
                dig, att få felaktiga uppgifter rättade och att få uppgifter
                raderade. Du kan också när som helst återkalla ditt samtycke.
                Kontakta föreningen så hjälper vi dig.
              </p>
              <p>
                Om du anser att vi behandlar dina uppgifter felaktigt kan du
                lämna in ett klagomål till Integritetsskyddsmyndigheten (IMY).
              </p>
            </Avsnitt>

            <PlatshallarNotis>
              Den här policyn är ett utkast som beskriver hur webbplatsen
              fungerar tekniskt. Styrelsen bör granska och vid behov komplettera
              texten – särskilt när det gäller medlemsregister och annan
              behandling som sker utanför webbplatsen – innan den publiceras.
            </PlatshallarNotis>
          </div>
        </div>
      </Sektion>
    </>
  );
}

function Avsnitt({
  rubrik,
  children,
}: {
  rubrik: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="t-underrubrik">{rubrik}</h2>
      <div className="mt-3 space-y-4 [&_p]:t-brod [&_p]:text-[#3A443E]">
        {children}
      </div>
    </section>
  );
}
