import Link from "next/link";
import type { Nyhet } from "@/content/nyheter";
import { bilder } from "@/content/bilder";
import { datumLangt } from "@/lib/format";
import { Foto } from "./Foto";
import { cx } from "@/lib/format";

/**
 * Nyhet i listform. `format="bred"` ger den ledande artikeln större tyngd.
 */
export function Nyhetskort({
  nyhet,
  format = "normal",
  prioritera = false,
}: {
  nyhet: Nyhet;
  format?: "normal" | "bred";
  prioritera?: boolean;
}) {
  const bred = format === "bred";

  return (
    <article className={cx("group", bred && "md:grid md:grid-cols-2 md:gap-8")}>
      {/* Bilden leder till samma artikel som rubriken intill. Den döljs för
          skärmläsare och tangentbord så att artikeln inte läses upp två
          gånger – rubriklänken nedan är den som räknas. */}
      <Link
        href={`/nyheter/${nyhet.slug}`}
        className="block focus-visible:outline-offset-4"
        aria-hidden="true"
        tabIndex={-1}
      >
        <Foto
          bild={bilder[nyhet.bild]}
          kredit={false}
          priority={prioritera}
          sizes={bred ? "(min-width: 768px) 46vw, 100vw" : "(min-width: 768px) 30vw, 100vw"}
          className={cx(
            "w-full transition-opacity duration-300 group-hover:opacity-92",
            bred ? "aspect-[4/3]" : "aspect-[3/2]"
          )}
        />
      </Link>

      <div className={cx(bred ? "mt-5 md:mt-0 md:self-center" : "mt-5")}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] text-[#515C6E]">
          <span className="font-semibold text-[#1178BE]">{nyhet.kategori}</span>
          <span aria-hidden="true" className="h-[3px] w-[3px] bg-[#D7DCE4]" />
          <time dateTime={nyhet.datum}>{datumLangt(nyhet.datum)}</time>
        </p>

        <h3
          className={cx(
            "mt-2.5",
            bred ? "t-rubrik" : "t-underrubrik"
          )}
        >
          <Link
            href={`/nyheter/${nyhet.slug}`}
            className="transition-colors hover:text-[#1178BE]"
          >
            {nyhet.titel}
          </Link>
        </h3>

        <p className={cx("t-brod mt-3 text-[#515C6E]", bred ? "matt" : "max-w-[46ch]")}>
          {nyhet.ingress}
        </p>
      </div>
    </article>
  );
}
