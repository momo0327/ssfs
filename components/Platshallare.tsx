import { cx } from "@/lib/format";

/**
 * Tydlig markering för uppgifter som ännu inte är bekräftade av styrelsen.
 * Syns både i text och för skärmläsare, så att inget platshållarinnehåll
 * av misstag läses som en faktauppgift.
 */
export function Platshallare({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-baseline gap-1.5 text-inherit decoration-dashed decoration-[#C98D1C] underline underline-offset-[5px]",
        className
      )}
    >
      {children}
      <span className="sr-only"> (uppgiften är inte bekräftad ännu)</span>
      <span
        aria-hidden="true"
        title="Uppgiften är inte bekräftad ännu"
        className="translate-y-[-0.1em] text-[0.68rem] font-semibold text-[#8A6212]"
      >
        (ej bekräftad)
      </span>
    </span>
  );
}

/** Informationsruta för längre platshållartexter. */
export function PlatshallarNotis({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-[3px] border-[#C98D1C] bg-[#C98D1C]/8 px-4 py-3 text-[0.9rem] leading-relaxed text-[#55605A]">
      <span className="font-semibold text-[#8A6212]">Att komplettera: </span>
      {children}
    </p>
  );
}
