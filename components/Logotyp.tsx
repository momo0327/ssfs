import Image from "next/image";
import { cx } from "@/lib/format";
import { forening } from "@/content/forening";

/**
 * Föreningens vapensköld. Filen ligger i /public/img/ssfs-logotyp.png.
 * Byts ut genom att ersätta filen – inget i koden behöver ändras.
 */
export function Logotyp({ className }: { className?: string }) {
  return (
    <span className={cx("relative block shrink-0 aspect-[1171/1343]", className)}>
      <Image
        src="/img/ssfs-logotyp.png"
        alt=""
        fill
        sizes="80px"
        priority
        className="object-contain"
      />
    </span>
  );
}

/**
 * Vapenskölden med föreningsnamnet intill.
 * `variant` styr textfärgen mot ljus respektive mörk bakgrund.
 */
export function Ordmarke({
  variant = "mork",
  className,
}: {
  variant?: "mork" | "ljus";
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Logotyp className="h-10 md:h-11" />
      <span className="leading-none">
        <span className="t-bred block text-[1.08rem] font-extrabold tracking-[-0.035em] md:text-[1.18rem]">
          {forening.kortnamn}
        </span>
        <span
          className={cx(
            "mt-[3px] hidden text-[0.66rem] font-medium leading-tight tracking-[0.01em] sm:block",
            variant === "ljus" ? "text-[#A8B6CC]" : "text-[#515C6E]"
          )}
        >
          {forening.namn}
        </span>
      </span>
    </span>
  );
}
