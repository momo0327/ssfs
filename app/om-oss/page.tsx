import type { Metadata } from "next";
import { omOss } from "@/content/sidor";
import { bilder } from "@/content/bilder";
import { Foto } from "@/components/Foto";
import { Sektion, Oppning } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";
import { PlatshallarNotis } from "@/components/Platshallare";

export const metadata: Metadata = {
  title: "Om oss",
  description:
    "SSFS är en ideell fotbollsförening. Läs om vår historia, vårt syfte, våra värderingar och styrelsen.",
  openGraph: {
    title: "Om oss | SSFS",
    description:
      "Läs om föreningens historia, syfte, vision, värderingar och styrelse.",
  },
};

export default function OmOssSida() {
  return (
    <>
      <Sidtopp rubrik={omOss.rubrik} ingress={omOss.ingress} />

      {/* Historia */}
      <Sektion>
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={omOss.historia.etikett}
              rubrik={omOss.historia.rubrik}
            />
            <Foto
              bild={bilder.studiebord}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="mt-10 aspect-[4/3] w-full"
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="matt space-y-5">
              {omOss.historia.stycken.map((s, i) => (
                <p key={i} className="t-brod text-[#2E3A4D]">
                  {s}
                </p>
              ))}
            </div>
            <div className="matt mt-7">
              <PlatshallarNotis>{omOss.historia.notis}</PlatshallarNotis>
            </div>
          </div>
        </div>
      </Sektion>

      {/* Syfte + vision, mörkt parti */}
      <Sektion morkt tat>
        <div className="ram grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <Oppning
              ljus
              etikett={omOss.syfte.etikett}
              rubrik={omOss.syfte.rubrik}
            />
            <p className="t-brod mt-5 max-w-[46ch] text-[#C2CCDA]">
              {omOss.syfte.text}
            </p>
          </div>
          <div>
            <Oppning
              ljus
              etikett={omOss.vision.etikett}
              rubrik={omOss.vision.rubrik}
            />
            <p className="t-brod mt-5 max-w-[46ch] text-[#C2CCDA]">
              {omOss.vision.text}
            </p>
          </div>
        </div>
      </Sektion>

      {/* Värderingar */}
      <Sektion>
        <div className="ram">
          <Oppning
            etikett={omOss.varderingar.etikett}
            rubrik={omOss.varderingar.rubrik}
            ingress={omOss.varderingar.ingress}
          />
          <dl className="mt-12 grid gap-x-12 gap-y-0 border-t border-[#D7DCE4] md:mt-16 md:grid-cols-2">
            {omOss.varderingar.lista.map((v) => (
              <div
                key={v.titel}
                className="border-b border-[#D7DCE4] py-7 md:py-9"
              >
                <dt className="t-underrubrik">{v.titel}</dt>
                <dd className="t-brod mt-2.5 max-w-[48ch] text-[#515C6E]">
                  {v.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Sektion>

      {/* Styrelsen */}
      <Sektion tat className="border-t border-[#D7DCE4]">
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={omOss.styrelse.etikett}
              rubrik={omOss.styrelse.rubrik}
              ingress={omOss.styrelse.ingress}
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-[#D7DCE4] border-y border-[#D7DCE4]">
              {omOss.styrelse.poster.map((p) => (
                <li key={p.roll} className="py-5">
                  <p className="t-liten text-[#515C6E]">{p.roll}</p>
                  <p className="t-bred mt-1 text-[1.05rem] font-bold tracking-[-0.02em]">
                    {p.namn}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                    <a href={`mailto:${p.epost}`} className="lank t-liten">
                      {p.epost}
                    </a>
                    {"telefon" in p && p.telefon ? (
                      <a
                        href={`tel:${p.telefon.replace(/\s/g, "")}`}
                        className="lank t-liten"
                      >
                        {p.telefon}
                      </a>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
            <p className="t-liten matt mt-7 text-[#515C6E]">
              {omOss.styrelse.notis}
            </p>
          </div>
        </div>
      </Sektion>

      {/* Föreningens arbete */}
      <Sektion tat className="border-t border-[#D7DCE4]">
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={omOss.arbete.etikett}
              rubrik={omOss.arbete.rubrik}
            />
          </div>
          <div className="matt space-y-5 lg:col-span-6 lg:col-start-7">
            {omOss.arbete.stycken.map((s, i) => (
              <p key={i} className="t-brod text-[#2E3A4D]">
                {s}
              </p>
            ))}
          </div>
        </div>
      </Sektion>
    </>
  );
}
