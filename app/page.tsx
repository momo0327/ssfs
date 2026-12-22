import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { start } from "@/content/sidor";
import { verksamhet } from "@/content/sidor";
import { bilder } from "@/content/bilder";
import { nyheterSorterade } from "@/content/nyheter";
import { Foto } from "@/components/Foto";
import { Sektion, Oppning } from "@/components/Sektion";
import { Nyhetskort } from "@/components/Nyhetskort";

export default function Startsida() {
  const [ledande, ...ovriga] = nyheterSorterade.slice(0, 3);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="pa-morkt relative isolate">
        <Foto
          bild={bilder.hero}
          priority
          overlay
          sizes="100vw"
          className="absolute inset-0 -z-10"
        />

        <div className="ram flex min-h-[clamp(32rem,84svh,46rem)] flex-col justify-end pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="intro max-w-[52rem]">
            <h1 className="t-hero whitespace-pre-line text-[#F7F7F4]">
              {start.hero.rubrik}
            </h1>

            <p className="matt-bred mt-7 text-[1.08rem] leading-relaxed text-[#D3DBE6] md:text-[1.2rem]">
              {start.hero.ingress}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={start.hero.primarKnapp.href} className="knapp knapp-primar">
                {start.hero.primarKnapp.titel}
              </Link>
              <Link
                href={start.hero.sekundarKnapp.href}
                className="knapp knapp-kontur-ljus"
              >
                {start.hero.sekundarKnapp.titel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ INTRODUKTION ============ */}
      <Sektion>
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={start.introduktion.etikett}
              rubrik={start.introduktion.rubrik}
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="matt space-y-5">
              {start.introduktion.stycken.map((s, i) => (
                <p key={i} className="t-brod text-[#2E3A4D]">
                  {s}
                </p>
              ))}
            </div>
            <Link
              href={start.introduktion.lank.href}
              className="lank mt-7 inline-flex items-center gap-2 font-medium"
            >
              {start.introduktion.lank.titel}
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </Sektion>

      {/* ============ VECKANS RYTM ============ */}
      <Sektion morkt tat>
        <div className="ram">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Oppning
                ljus
                etikett={start.veckan.etikett}
                rubrik={start.veckan.rubrik}
                ingress={start.veckan.ingress}
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl className="divide-y divide-[#263C5C] border-y border-[#263C5C]">
                {start.veckan.punkter.map((p) => (
                  <div
                    key={p.vad}
                    className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[13rem_1fr]"
                  >
                    <dt className="text-[0.85rem] font-semibold text-[#4FA8E0]">
                      {p.nar}
                    </dt>
                    <dd>
                      <p className="t-bred text-[1.08rem] font-bold tracking-[-0.02em] text-[#F7F7F4]">
                        {p.vad}
                      </p>
                      <p className="t-brod mt-1.5 max-w-[46ch] text-[#A8B6CC]">
                        {p.text}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="t-liten mt-6 max-w-[56ch] border-l-[3px] border-[#C98D1C] pl-4 text-[#A8B6CC]">
                {start.veckan.notis}
              </p>
            </div>
          </div>
        </div>
      </Sektion>

      {/* ============ VERKSAMHET ============ */}
      <Sektion className="border-t border-[#D7DCE4]">
        <div className="ram">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <Oppning
                  etikett={start.verksamhetTeaser.etikett}
                  rubrik={start.verksamhetTeaser.rubrik}
                  ingress={start.verksamhetTeaser.ingress}
                />
                <Foto
                  bild={bilder.lokalen}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="mt-10 hidden aspect-[5/4] w-full lg:block"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ul className="border-t border-[#D7DCE4]">
                {verksamhet.omraden.map((o) => (
                  <li key={o.id} className="border-b border-[#D7DCE4]">
                    <Link
                      href={`/verksamhet#${o.id}`}
                      className="group flex items-baseline justify-between gap-6 py-6 transition-colors hover:text-[#1178BE] md:py-7"
                    >
                      <div>
                        <h3 className="t-underrubrik">{o.rubrik}</h3>
                        <p className="t-brod mt-2 max-w-[48ch] text-[#515C6E]">
                          {o.text}
                        </p>
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-[#94A0B4] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1178BE]"
                        strokeWidth={1.8}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={start.verksamhetTeaser.lank.href}
                className="knapp knapp-sekundar mt-8"
              >
                {start.verksamhetTeaser.lank.titel}
              </Link>
            </div>
          </div>
        </div>
      </Sektion>

      {/* ============ NYHETER ============ */}
      {ledande && (
        <Sektion className="border-t border-[#D7DCE4]">
          <div className="ram">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Oppning etikett="Nyheter" rubrik="Senast från föreningen" />
              <Link href="/nyheter" className="lank font-medium">
                Alla nyheter
              </Link>
            </div>

            <div className="mt-12 md:mt-16">
              <Nyhetskort nyhet={ledande} format="bred" />
            </div>

            {ovriga.length > 0 && (
              <div className="mt-14 grid gap-10 border-t border-[#D7DCE4] pt-12 sm:grid-cols-2 md:gap-12">
                {ovriga.map((n) => (
                  <Nyhetskort key={n.slug} nyhet={n} />
                ))}
              </div>
            )}
          </div>
        </Sektion>
      )}

      {/* ============ GEMENSKAP ============ */}
      <Sektion morkt>
        <div className="ram grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              ljus
              etikett={start.gemenskap.etikett}
              rubrik={start.gemenskap.rubrik}
            />
            <div className="matt mt-6 space-y-5">
              {start.gemenskap.stycken.map((s, i) => (
                <p key={i} className="t-brod text-[#C2CCDA]">
                  {s}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Foto
              bild={bilder.flickgrupp}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[16/10] w-full"
            />
            <dl className="mt-10 divide-y divide-[#263C5C] border-y border-[#263C5C]">
              {start.gemenskap.punkter.map((p) => (
                <div key={p.rubrik} className="py-5">
                  <dt className="t-bred text-[1.02rem] font-bold tracking-[-0.02em] text-[#F7F7F4]">
                    {p.rubrik}
                  </dt>
                  <dd className="t-brod mt-1.5 max-w-[52ch] text-[#A8B6CC]">
                    {p.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Sektion>

      {/* ============ SAMARBETEN + HANDLING ============ */}
      <Sektion tat className="border-t border-[#D7DCE4]">
        <div className="ram grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Oppning
              etikett={start.partner.etikett}
              rubrik={start.partner.rubrik}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-ingress matt">{start.partner.ingress}</p>
            <Link
              href={start.partner.lank.href}
              className="knapp knapp-sekundar mt-7"
            >
              {start.partner.lank.titel}
            </Link>
          </div>
        </div>
      </Sektion>
    </>
  );
}
