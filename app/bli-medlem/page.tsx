import type { Metadata } from "next";
import Link from "next/link";
import { bliMedlem } from "@/content/sidor";
import { bilder } from "@/content/bilder";
import { forening } from "@/content/forening";
import { Foto } from "@/components/Foto";
import { Sektion, Oppning } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";
import { Platshallare } from "@/components/Platshallare";

export const metadata: Metadata = {
  title: "Varför bli medlem",
  description:
    "Vad ett medlemskap i SSFS ger dig: läxhjälp, idrott, lovaktiviteter och en röst på årsmötet. Medlemskapet är öppet för alla, oavsett bakgrund eller tidigare erfarenhet.",
  openGraph: {
    title: "Varför bli medlem | SSFS",
    description:
      "Stöd i skolan varje vecka, idrott på helgerna och aktiviteter under loven. Det här får du som medlem i SSFS.",
  },
};

export default function BliMedlemSida() {
  return (
    <>
      <Sidtopp rubrik={bliMedlem.rubrik} ingress={bliMedlem.ingress} />

      {/* Vad du får */}
      <Sektion>
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={bliMedlem.varfor.etikett}
              rubrik={bliMedlem.varfor.rubrik}
            />
            <Foto
              bild={bilder.lagbildSommar}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="mt-10 aspect-[4/3] w-full"
            />
          </div>

          <dl className="lg:col-span-6 lg:col-start-7">
            {bliMedlem.varfor.lista.map((v, i) => (
              <div
                key={v.titel}
                className={`border-b border-[#D7DCE4] py-6 ${i === 0 ? "border-t pt-0 lg:pt-6" : ""}`}
              >
                <dt className="t-underrubrik">{v.titel}</dt>
                <dd className="t-brod mt-2 max-w-[48ch] text-[#515C6E]">
                  {v.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Sektion>

      {/* Vem kan bli medlem */}
      <Sektion morkt tat>
        <div className="ram grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              ljus
              etikett={bliMedlem.vemKan.etikett}
              rubrik={bliMedlem.vemKan.rubrik}
            />
          </div>
          <p className="t-brod matt text-[#C2CCDA] lg:col-span-6 lg:col-start-7">
            {bliMedlem.vemKan.text}
          </p>
        </div>
      </Sektion>

      {/* Fyra steg – ett verkligt förlopp, därför numrerat */}
      <Sektion>
        <div className="ram">
          <Oppning
            etikett={bliMedlem.steg.etikett}
            rubrik={bliMedlem.steg.rubrik}
          />

          <ol className="mt-12 md:mt-16">
            {bliMedlem.steg.lista.map((s, i) => (
              <li
                key={s.titel}
                className="grid gap-x-8 gap-y-2 border-t border-[#D7DCE4] py-7 last:border-b md:grid-cols-[4rem_1fr] md:py-9"
              >
                <span
                  aria-hidden="true"
                  className="t-bred text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] text-[#1178BE] md:text-[2rem]"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="t-underrubrik">
                    <span className="sr-only">Steg {i + 1}: </span>
                    {s.titel}
                  </h3>
                  <p className="t-brod mt-2 max-w-[54ch] text-[#515C6E]">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Sektion>

      {/* Avgift */}
      <Sektion tat className="border-t border-[#D7DCE4] bg-[#EBEDF1]">
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={bliMedlem.avgift.etikett}
              rubrik={bliMedlem.avgift.rubrik}
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="flex items-baseline gap-2.5">
              <span className="t-bred text-[2.6rem] font-extrabold leading-none tracking-[-0.035em] md:text-[3.1rem]">
                {bliMedlem.avgift.belopp}
              </span>
              <span className="t-brod text-[#515C6E]">
                {bliMedlem.avgift.period}
              </span>
            </p>

            <p className="t-brod matt mt-5 text-[#515C6E]">
              {bliMedlem.avgift.tillagg}
            </p>

            <p className="t-brod matt mt-7 border-l-[3px] border-[#1178BE] pl-4 text-[#2E3A4D]">
              {bliMedlem.avgift.stod}
            </p>

            <dl className="mt-8 space-y-3">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <dt className="t-liten font-semibold">Bankgiro</dt>
                <dd className="t-liten text-[#515C6E]">
                  {forening.bankgiroPlatshallare ? (
                    <Platshallare>{forening.bankgiro}</Platshallare>
                  ) : (
                    forening.bankgiro
                  )}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <dt className="t-liten font-semibold">Swish</dt>
                <dd className="t-liten text-[#515C6E]">
                  {forening.swishPlatshallare ? (
                    <Platshallare>{forening.swish}</Platshallare>
                  ) : (
                    forening.swish
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Sektion>

      {/* Handling */}
      <Sektion morkt tat>
        <div className="ram flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Oppning ljus rubrik={bliMedlem.handling.rubrik} som="h2" />
            <p className="t-brod mt-4 max-w-[44ch] text-[#A8B6CC]">
              {bliMedlem.handling.text}
            </p>
          </div>
          <Link
            href={bliMedlem.handling.knapp.href}
            className="knapp knapp-primar"
          >
            {bliMedlem.handling.knapp.titel}
          </Link>
        </div>
      </Sektion>
    </>
  );
}
