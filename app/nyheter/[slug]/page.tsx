import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { nyheter, nyheterSorterade, hamtaNyhet } from "@/content/nyheter";
import { bilder } from "@/content/bilder";
import { forening } from "@/content/forening";
import { Foto } from "@/components/Foto";
import { Nyhetskort } from "@/components/Nyhetskort";
import { Sektion, Oppning } from "@/components/Sektion";
import { datumLangt } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return nyheter.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const nyhet = hamtaNyhet(slug);
  if (!nyhet) return { title: "Nyheten hittades inte" };

  return {
    title: nyhet.titel,
    description: nyhet.ingress,
    openGraph: {
      type: "article",
      title: nyhet.titel,
      description: nyhet.ingress,
      publishedTime: nyhet.datum,
      images: [{ url: bilder[nyhet.bild].src }],
    },
  };
}

/** Enkel textrenderare: tom rad = nytt stycke, "## " = mellanrubrik. */
function Artikeltext({ text }: { text: string }) {
  const block = text.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="space-y-5">
      {block.map((b, i) => {
        const rad = b.trim();
        if (rad.startsWith("## ")) {
          return (
            <h2 key={i} className="t-underrubrik !mt-11 first:!mt-0">
              {rad.slice(3)}
            </h2>
          );
        }
        return (
          <p key={i} className="t-brod text-[#2E3A4D]">
            {rad}
          </p>
        );
      })}
    </div>
  );
}

export default async function NyhetsArtikel({ params }: Props) {
  const { slug } = await params;
  const nyhet = hamtaNyhet(slug);
  if (!nyhet) notFound();

  const andra = nyheterSorterade.filter((n) => n.slug !== nyhet.slug).slice(0, 2);
  const bild = bilder[nyhet.bild];

  const strukturerad = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: nyhet.titel,
    datePublished: nyhet.datum,
    description: nyhet.ingress,
    image: bild.src,
    inLanguage: "sv-SE",
    author: { "@type": "Organization", name: forening.namn },
    publisher: { "@type": "Organization", name: forening.namn },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturerad) }}
      />

      <article>
        {/* Artikeltopp */}
        <div className="pa-morkt">
          <div className="ram pb-14 pt-10 md:pb-16 md:pt-12">
            <Link
              href="/nyheter"
              className="lank inline-flex items-center gap-2 text-[0.9rem] font-medium"
            >
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={2} />
              Alla nyheter
            </Link>

            <p className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.85rem] text-[#A8B6CC]">
              <span className="font-semibold text-[#4FA8E0]">
                {nyhet.kategori}
              </span>
              <span aria-hidden="true" className="h-[3px] w-[3px] bg-[#263C5C]" />
              <time dateTime={nyhet.datum}>{datumLangt(nyhet.datum)}</time>
            </p>

            <h1 className="t-rubrik mt-3 max-w-[22ch] text-[#F7F7F4]">
              {nyhet.titel}
            </h1>

            <p className="t-ingress matt-bred mt-6 text-[#C2CCDA]">
              {nyhet.ingress}
            </p>
          </div>
        </div>

        {/* Artikelbild */}
        <div className="ram -mt-8 md:-mt-10">
          <Foto
            bild={bild}
            priority
            sizes="(min-width: 1280px) 76rem, 100vw"
            className="aspect-[16/9] w-full"
          />
        </div>

        {/* Brödtext */}
        <Sektion>
          <div className="ram">
            <div className="matt-bred">
              <Artikeltext text={nyhet.text} />

              {/* Hänvisning till den ursprungliga artikeln, när nyheten
                  bygger på något som publicerats någon annanstans. */}
              {nyhet.kalla ? (
                <p className="mt-10 border-t border-[#D7DCE4] pt-6">
                  <a
                    href={nyhet.kalla.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lank t-brod font-semibold"
                  >
                    {`Läs hela artikeln hos ${nyhet.kalla.utgivare}`}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </Sektion>
      </article>

      {/* Fler nyheter */}
      {andra.length > 0 && (
        <Sektion tat className="border-t border-[#D7DCE4]">
          <div className="ram">
            <Oppning rubrik="Fler nyheter" som="h2" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {andra.map((n) => (
                <Nyhetskort key={n.slug} nyhet={n} />
              ))}
            </div>
          </div>
        </Sektion>
      )}
    </>
  );
}
