import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { verksamhet } from "@/content/sidor";
import { bilder } from "@/content/bilder";
import { Foto } from "@/components/Foto";
import { Sektion, Oppning } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";
import { PlatshallarNotis } from "@/components/Platshallare";
import { cx } from "@/lib/format";

export const metadata: Metadata = {
  title: "Verksamhet",
  description:
    "Fotboll, barn- och ungdomsverksamhet, träningar, turneringar, evenemang och gemenskap. Så ser verksamheten i SSFS ut.",
  openGraph: {
    title: "Verksamhet | SSFS",
    description:
      "Träningar, lag, turneringar och gemenskap – det här gör SSFS under året.",
  },
};

export default function VerksamhetSida() {
  return (
    <>
      <Sidtopp rubrik={verksamhet.rubrik} ingress={verksamhet.ingress} />

      {/* Snabbnavigering mellan områdena */}
      <div className="border-b border-[#D7DCE4] bg-[#EBEDF1]">
        <nav aria-label="Verksamhetsområden" className="ram py-4">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {verksamhet.omraden.map((o) => (
              <li key={o.id}>
                <a
                  href={`#${o.id}`}
                  className="lank text-[0.9rem] font-medium"
                >
                  {o.etikett}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="ram pt-10 md:pt-12">
        <div className="matt-bred">
          <PlatshallarNotis>{verksamhet.notis}</PlatshallarNotis>
        </div>
      </div>

      {/* Områdena – växlande sidor för bilden ger en editoriell rytm */}
      {verksamhet.omraden.map((o, i) => {
        const bildTillHoger = i % 2 === 0;
        return (
          <section
            key={o.id}
            id={o.id}
            className={cx(
              "scroll-mt-24 py-16 md:py-24",
              i > 0 && "border-t border-[#D7DCE4]",
              i % 4 === 3 && "bg-[#EBEDF1]"
            )}
          >
            <div className="ram grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div
                className={cx(
                  "lg:col-span-5",
                  bildTillHoger ? "lg:order-1" : "lg:order-2 lg:col-start-8"
                )}
              >
                <Oppning etikett={o.etikett} rubrik={o.rubrik} som="h2" />
                <p className="t-brod matt mt-5 text-[#2E3A4D]">{o.text}</p>

                <ul className="mt-7 space-y-3">
                  {o.punkter.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-[5px] size-4 shrink-0 text-[#1178BE]"
                        strokeWidth={2.4}
                      />
                      <span className="t-brod max-w-[44ch] text-[#2E3A4D]">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>

                {"platser" in o && o.platser ? (
                  <div className="mt-8 border-t border-[#D7DCE4] pt-6">
                    <p className="t-liten font-semibold text-[#515C6E]">
                      {o.platser.rubrik}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-2.5 gap-y-2">
                      {o.platser.lista.map((plats) => (
                        <li
                          key={plats}
                          className="rounded-xs border border-[#D7DCE4] bg-white px-3 py-1.5 text-[0.86rem] text-[#2E3A4D]"
                        >
                          {plats}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div
                className={cx(
                  "lg:col-span-6",
                  bildTillHoger
                    ? "lg:order-2 lg:col-start-7"
                    : "lg:order-1 lg:col-start-1"
                )}
              >
                <Foto
                  bild={bilder[o.bild]}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </section>
        );
      })}

      {/* Handlingsuppmaning */}
      <Sektion morkt tat>
        <div className="ram flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Oppning
              ljus
              rubrik="Vill du vara med?"
              som="h2"
            />
            <p className="t-brod mt-4 max-w-[44ch] text-[#A8B6CC]">
              Kom och prova en träning innan du bestämmer dig. Det kostar
              ingenting och du behöver inte anmäla dig i förväg.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/kontakt?amne=medlem" className="knapp knapp-primar">
              Bli medlem
            </Link>
            <Link href="/bli-medlem" className="knapp knapp-kontur-ljus">
              Varför bli medlem
            </Link>
          </div>
        </div>
      </Sektion>
    </>
  );
}
