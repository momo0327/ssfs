import type { Metadata } from "next";
import { nyheterSorterade } from "@/content/nyheter";
import { Nyhetskort } from "@/components/Nyhetskort";
import { Sektion } from "@/components/Sektion";
import { Sidtopp } from "@/components/Sidtopp";

export const metadata: Metadata = {
  title: "Nyheter",
  description:
    "Nyheter och information från SSFS – föreningsnytt, matcher, evenemang och verksamhet.",
  openGraph: {
    title: "Nyheter | SSFS",
    description: "Föreningsnytt, matcher, evenemang och information från SSFS.",
  },
};

export default function NyhetsSida() {
  const [ledande, ...ovriga] = nyheterSorterade;

  return (
    <>
      <Sidtopp
        rubrik="Nyheter"
        ingress="Information, kallelser och berättelser från verksamheten. Här lägger föreningen ut det som är aktuellt."
      />

      <Sektion>
        <div className="ram">
          {nyheterSorterade.length === 0 ? (
            <p className="t-ingress matt">
              Det finns inga publicerade nyheter ännu. Håll utkik – föreningen
              lägger ut information här.
            </p>
          ) : (
            <>
              <Nyhetskort nyhet={ledande} format="bred" prioritera />

              {ovriga.length > 0 && (
                <div className="mt-16 grid gap-12 border-t border-[#D8D5C9] pt-14 sm:grid-cols-2 lg:grid-cols-3">
                  {ovriga.map((n) => (
                    <Nyhetskort key={n.slug} nyhet={n} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </Sektion>
    </>
  );
}
