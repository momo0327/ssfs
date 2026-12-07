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
  const extern = bild.src.startsWith("http");

  return (
    <figure
      className={cx(
        "overflow-hidden bg-[#16281F]",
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
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,28,23,.94)_0%,rgba(14,28,23,.62)_42%,rgba(14,28,23,.30)_100%),linear-gradient(to_right,rgba(14,28,23,.72)_0%,rgba(14,28,23,.22)_58%,transparent_100%)]"
        />
      )}

      {kredit && extern && bild.foto && (
        <figcaption className="pointer-events-none absolute bottom-0 right-0 z-10 bg-[#0E1C17]/72 px-2 py-1 text-[0.63rem] font-medium leading-none text-[#A9B5AE]">
          Foto: {bild.foto.av} / {bild.foto.kalla}
        </figcaption>
      )}
    </figure>
  );
}
