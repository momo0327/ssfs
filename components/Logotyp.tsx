import { cx } from "@/lib/format";

/**
 * SSFS-märket. En sköld med en bollrundel och föreningens initialer.
 * Ersätts enkelt med föreningens officiella logotyp:
 * lägg filen i /public/img/ och byt ut innehållet i denna komponent
 * mot <Image src="/img/ssfs-logotyp.svg" ... />.
 */
export function Logotyp({
  className,
  variant = "mork",
}: {
  className?: string;
  variant?: "mork" | "ljus";
}) {
  const ram = variant === "ljus" ? "#F7F6F1" : "#0E1C17";
  const text = variant === "ljus" ? "#0E1C17" : "#F7F6F1";

  return (
    <svg
      viewBox="0 0 40 44"
      className={cx("shrink-0", className)}
      role="img"
      aria-label="SSFS föreningsmärke"
      focusable="false"
    >
      {/* Sköld */}
      <path
        d="M2 2h36v24.5c0 7.2-5.9 11.9-18 15.5C7.9 38.4 2 33.7 2 26.5V2Z"
        fill={ram}
      />
      {/* Horisontellt band i himmelsblått */}
      <path
        d="M2 17.5h36v7.2H2z"
        fill="#1178BE"
      />
      {/* Initialer */}
      <text
        x="20"
        y="14.4"
        textAnchor="middle"
        fill={text}
        fontFamily="var(--font-archivo), sans-serif"
        fontSize="11.2"
        fontWeight="800"
        letterSpacing="-0.4"
      >
        SSFS
      </text>
      {/* Bollrundel */}
      <circle cx="20" cy="32.6" r="5.1" fill="none" stroke={text} strokeWidth="1.7" />
      <path
        d="M20 27.5v3.1M20 34.6v3.1M14.9 32.6h3.1M21.9 32.6h3.1"
        stroke={text}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Logotyp med föreningsnamnet intill. */
export function Ordmarke({
  variant = "mork",
  className,
}: {
  variant?: "mork" | "ljus";
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Logotyp variant={variant} className="h-9 w-auto md:h-10" />
      <span className="leading-none">
        <span
          className="block t-bred text-[1.08rem] font-extrabold tracking-[-0.035em] md:text-[1.18rem]"
        >
          SSFS
        </span>
        <span
          className={cx(
            "mt-[3px] hidden text-[0.66rem] font-medium leading-tight tracking-[0.01em] sm:block",
            variant === "ljus" ? "text-[#A9B5AE]" : "text-[#55605A]"
          )}
        >
          Somaliska Svenska Fotbollssällskapet
        </span>
      </span>
    </span>
  );
}
