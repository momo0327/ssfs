import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";
import { kontakt } from "@/content/sidor";
import { forening } from "@/content/forening";
import { Kontaktformular } from "@/components/Kontaktformular";
import { Sektion } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";
import { Platshallare } from "@/components/Platshallare";

export const metadata: Metadata = {
  title: "Kontakta oss",
  description:
    "Kontakta SSFS om medlemskap, träningar eller samarbete. Skicka ett meddelande via formuläret eller mejla föreningen direkt.",
  openGraph: {
    title: "Kontakta oss | SSFS",
    description:
      "Frågor om medlemskap, träningar eller samarbete? Hör av dig till föreningen.",
  },
};

/**
 * Sidtoppen följer knappen besökaren klickade på. "Bli medlem" leder hit
 * med ?amne=medlem och får då en rubrik som motsvarar knappen, medan
 * "Kontakta oss" ger den vanliga kontaktrubriken. Själva sidan och
 * formuläret är detsamma i båda fallen.
 */
async function Toppen({
  sokparametrar,
}: {
  sokparametrar: Promise<{ [nyckel: string]: string | string[] | undefined }>;
}) {
  const { amne } = await sokparametrar;
  const somMedlem = amne === "medlem";
  const text = somMedlem ? kontakt.somMedlem : kontakt;

  return <Sidtopp rubrik={text.rubrik} ingress={text.ingress} />;
}

export default function KontaktSida({
  searchParams,
}: {
  searchParams: Promise<{ [nyckel: string]: string | string[] | undefined }>;
}) {
  const a = forening.adress;

  return (
    <>
      <Suspense
        fallback={<Sidtopp rubrik={kontakt.rubrik} ingress={kontakt.ingress} />}
      >
        <Toppen sokparametrar={searchParams} />
      </Suspense>

      <Sektion>
        <div className="ram grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Formulär */}
          <div className="lg:col-span-7">
            <h2 className="t-rubrik">{kontakt.formularRubrik}</h2>
            <div className="mt-8">
              <Kontaktformular />
            </div>
          </div>

          {/* Uppgifter */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="t-underrubrik">{kontakt.uppgifterRubrik}</h2>

            <dl className="mt-6 divide-y divide-[#D7DCE4] border-y border-[#D7DCE4]">
              <Rad ikon={<Mail aria-hidden="true" className="size-4" strokeWidth={1.9} />} etikett="E-post">
                <a href={`mailto:${forening.epost}`} className="lank break-all">
                  {forening.epostPlatshallare ? (
                    <Platshallare>{forening.epost}</Platshallare>
                  ) : (
                    forening.epost
                  )}
                </a>
              </Rad>

              <Rad ikon={<Phone aria-hidden="true" className="size-4" strokeWidth={1.9} />} etikett="Telefon">
                <a
                  href={`tel:${forening.telefon.replace(/\s/g, "")}`}
                  className="lank"
                >
                  {forening.telefonPlatshallare ? (
                    <Platshallare>{forening.telefon}</Platshallare>
                  ) : (
                    forening.telefon
                  )}
                </a>
              </Rad>

              <Rad ikon={<MapPin aria-hidden="true" className="size-4" strokeWidth={1.9} />} etikett="Adress">
                <address className="not-italic">
                  {a.platshallare ? (
                    <Platshallare>
                      {a.gata}, {a.postnummer} {a.ort}
                    </Platshallare>
                  ) : (
                    <>
                      {a.gata}
                      <br />
                      {a.postnummer} {a.ort}
                      <br />
                      {a.kommun}
                    </>
                  )}
                </address>
              </Rad>

              <Rad
                ikon={<Building2 aria-hidden="true" className="size-4" strokeWidth={1.9} />}
                etikett="Organisationsnummer"
              >
                {forening.organisationsnummerPlatshallare ? (
                  <Platshallare>{forening.organisationsnummer}</Platshallare>
                ) : (
                  forening.organisationsnummer
                )}
              </Rad>
            </dl>

            {forening.sociala.length > 0 && (
              <div className="mt-8">
                <h3 className="text-[0.9rem] font-semibold">Sociala medier</h3>
                <ul className="mt-3 space-y-2">
                  {forening.sociala.map((s) => (
                    <li key={s.namn}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lank t-liten"
                      >
                        {s.platshallare ? (
                          <Platshallare>{s.namn}</Platshallare>
                        ) : (
                          s.namn
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="t-liten mt-8 border-l-[3px] border-[#1178BE] pl-4 text-[#515C6E]">
              Föreningen har inget bemannat kansli. Meddelanden läses av
              styrelsen, som svarar så snart de kan.
            </p>
          </aside>
        </div>
      </Sektion>
    </>
  );
}

function Rad({
  ikon,
  etikett,
  children,
}: {
  ikon: React.ReactNode;
  etikett: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3.5 py-4">
      <span className="mt-[3px] shrink-0 text-[#1178BE]">{ikon}</span>
      <div>
        <dt className="text-[0.8rem] font-semibold text-[#515C6E]">{etikett}</dt>
        <dd className="t-liten mt-0.5 text-[#10192B]">{children}</dd>
      </div>
    </div>
  );
}
