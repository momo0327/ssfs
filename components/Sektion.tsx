import { cx } from "@/lib/format";

/** Sektionsomslag med konsekvent vertikal rytm. */
export function Sektion({
  children,
  className,
  tat = false,
  id,
  morkt = false,
}: {
  children: React.ReactNode;
  className?: string;
  tat?: boolean;
  id?: string;
  morkt?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        tat ? "py-14 md:py-20" : "py-20 md:py-28 lg:py-32",
        morkt && "pa-morkt",
        className
      )}
    >
      {children}
    </section>
  );
}

/**
 * Sektionsöppning: kritstrecket plus etikett, rubrik och eventuell ingress.
 * Den återkommande strukturbäraren genom hela webbplatsen.
 */
export function Oppning({
  etikett,
  rubrik,
  ingress,
  som: Rubrik = "h2",
  ljus = false,
  className,
}: {
  etikett?: string;
  rubrik: string;
  ingress?: string;
  som?: "h1" | "h2" | "h3";
  ljus?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("markor", ljus && "markor-ljus", className)}>
      {etikett && (
        <p
          className={cx(
            "mb-3 text-[0.82rem] font-semibold tracking-[0.015em]",
            ljus ? "text-[#4FA8E0]" : "text-[#1178BE]"
          )}
        >
          {etikett}
        </p>
      )}
      <Rubrik className={cx(Rubrik === "h1" ? "t-sidrubrik" : "t-rubrik", "max-w-[20ch]")}>
        {rubrik}
      </Rubrik>
      {ingress && <p className="t-ingress matt-bred mt-5">{ingress}</p>}
    </div>
  );
}
