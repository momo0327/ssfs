import Image from "next/image";
import type { Bild } from "@/content/bilder";
import { cx } from "@/lib/format";

/**
 * Bildkomponent som hanterar beskärning, fokuspunkt och fotografkredit.
 * Fungerar lika för Unsplash-bilder och för föreningens egna bilder i /public/img/.
 */
export function Foto({
  bild,
  className,
  bildClassName,
  sizes = "100vw",
  priority = false,
  kredit = true,
  overlay = false,
}: {
  bild: Bild;
  className?: string;
  bildClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Visa fotografkredit i hörnet. */
  kredit?: boolean;
  /** Lägg en mörk toning över bilden så att text ovanpå blir läsbar. */
  overlay?: boolean;
}) {
  return (
    <figure
      className={cx(
        "overflow-hidden bg-[#16263F]",
        // Låt anroparen styra positioneringen när bilden används som bakgrund.
        className?.includes("absolute") ? "" : "relative",
        className
      )}
    >
      <Image
        src={bild.src}
        alt={bild.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={78}
        className={cx("object-cover", bildClassName)}
        style={{ objectPosition: bild.fokus ?? "50% 50%" }}
      />

      {overlay && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,27,51,.95)_0%,rgba(13,27,51,.74)_38%,rgba(13,27,51,.48)_100%),linear-gradient(to_right,rgba(13,27,51,.80)_0%,rgba(13,27,51,.34)_62%,rgba(13,27,51,.12)_100%)]"
        />
      )}

      {/* Krediten följer bildens uppgifter, inte var filen ligger: även
          en bild vi sparat lokalt kan vara någon annans och måste då
          visa fotobyline. */}
      {kredit && bild.foto && (
        <figcaption className="pointer-events-none absolute bottom-0 right-0 z-10 bg-[#0D1B33]/72 px-2 py-1 text-[0.63rem] font-medium leading-none text-[#A8B6CC]">
          {bild.foto.av
            ? `Foto: ${bild.foto.av} / ${bild.foto.kalla}`
            : `Foto: ${bild.foto.kalla}`}
        </figcaption>
      )}
    </figure>
  );
}
