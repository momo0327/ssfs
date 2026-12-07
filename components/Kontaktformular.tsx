"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import { kontaktSchema, amnesval } from "@/lib/kontaktSchema";
import { forening } from "@/content/forening";
import { cx } from "@/lib/format";

type Falt = "namn" | "epost" | "telefon" | "amne" | "meddelande" | "samtycke";
type Status = "vilar" | "skickar" | "klart" | "fel";

const TOMT = {
  namn: "",
  epost: "",
  telefon: "",
  amne: "",
  meddelande: "",
  samtycke: false,
  webbplats: "",
};

export function Kontaktformular() {
  const [varden, setVarden] = useState(TOMT);
  const [fel, setFel] = useState<Partial<Record<Falt, string>>>({});
  const [rort, setRort] = useState<Partial<Record<Falt, boolean>>>({});
  const [status, setStatus] = useState<Status>("vilar");
  const [serverFel, setServerFel] = useState("");
  const oppnad = useRef<number>(0);
  const sammanfattning = useRef<HTMLDivElement>(null);
  const kvittens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    oppnad.current = Date.now();
  }, []);

  function validera(data = varden): Partial<Record<Falt, string>> {
    const r = kontaktSchema.safeParse({ ...data, oppnad: oppnad.current });
    if (r.success) return {};
    const ut: Partial<Record<Falt, string>> = {};
    for (const i of r.error.issues) {
      const n = String(i.path[0] ?? "") as Falt;
      if (n && !ut[n]) ut[n] = i.message;
    }
    return ut;
  }

  function andra(namn: keyof typeof TOMT, varde: string | boolean) {
    const nya = { ...varden, [namn]: varde };
    setVarden(nya);
    // Rätta felmeddelandet direkt när fältet redan varit rört
    if (rort[namn as Falt]) {
      setFel((f) => ({ ...f, [namn]: validera(nya)[namn as Falt] }));
    }
  }

  function lamna(namn: Falt) {
    setRort((r) => ({ ...r, [namn]: true }));
    setFel((f) => ({ ...f, [namn]: validera()[namn] }));
  }

  async function skicka(e: React.FormEvent) {
    e.preventDefault();
    setServerFel("");

    const nyaFel = validera();
    setFel(nyaFel);
    setRort({
      namn: true, epost: true, telefon: true,
      amne: true, meddelande: true, samtycke: true,
    });

    if (Object.keys(nyaFel).length > 0) {
      setStatus("fel");
      // Flytta fokus till felsammanfattningen så att skärmläsare hör den
      requestAnimationFrame(() => sammanfattning.current?.focus());
      return;
    }

    setStatus("skickar");

    try {
      const svar = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...varden, oppnad: oppnad.current }),
      });

      const kropp = await svar.json().catch(() => ({}));

      if (svar.ok && kropp.ok) {
        setStatus("klart");
        setVarden(TOMT);
        setFel({});
        setRort({});
        requestAnimationFrame(() => kvittens.current?.focus());
        return;
      }

      if (kropp.faltfel) setFel(kropp.faltfel);
      setServerFel(
        kropp.meddelande ??
          "Meddelandet kunde inte skickas. Försök igen om en stund."
      );
      setStatus("fel");
      requestAnimationFrame(() => sammanfattning.current?.focus());
    } catch {
      setServerFel(
        "Meddelandet kunde inte skickas. Kontrollera din internetanslutning och försök igen."
      );
      setStatus("fel");
      requestAnimationFrame(() => sammanfattning.current?.focus());
    }
  }

  /* ── Kvittens ─────────────────────────────────────────────── */
  if (status === "klart") {
    return (
      <div
        ref={kvittens}
        tabIndex={-1}
        role="status"
        className="border-l-[3px] border-[#1178BE] bg-white px-6 py-7"
      >
        <div className="flex items-start gap-3">
          <Check
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-[#1178BE]"
            strokeWidth={2.4}
          />
          <div>
            <h3 className="t-underrubrik">Tack, meddelandet är skickat</h3>
            <p className="t-brod mt-2.5 max-w-[48ch] text-[#55605A]">
              Vi har tagit emot ditt meddelande och hör av oss till den
              e-postadress du angav. Föreningen drivs ideellt, så svaret kan
              dröja någon dag.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("vilar");
                oppnad.current = Date.now();
              }}
              className="knapp knapp-sekundar mt-6"
            >
              Skicka ett till meddelande
            </button>
          </div>
        </div>
      </div>
    );
  }

  const harFel = Object.values(fel).some(Boolean);
  const skickar = status === "skickar";

  return (
    <form onSubmit={skicka} noValidate>
      {/* Felsammanfattning */}
      {(harFel || serverFel) && (
        <div
          ref={sammanfattning}
          tabIndex={-1}
          role="alert"
          className="mb-8 border-l-[3px] border-[#B3261E] bg-[#B3261E]/6 px-5 py-4"
        >
          <p className="flex items-start gap-2.5 font-semibold text-[#8C1D18]">
            <AlertCircle
              aria-hidden="true"
              className="mt-[3px] size-4 shrink-0"
              strokeWidth={2.2}
            />
            {serverFel || "Meddelandet kunde inte skickas"}
          </p>
          {harFel && (
            <ul className="mt-2.5 space-y-1 pl-7 text-[0.9rem] text-[#8C1D18]">
              {(Object.entries(fel) as [Falt, string][])
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <li key={k}>
                    <a href={`#f-${k}`} className="underline underline-offset-2">
                      {v}
                    </a>
                  </li>
                ))}
            </ul>
          )}
        </div>
      )}

      <div className="space-y-6">
        <Falt
          id="namn"
          etikett="För- och efternamn"
          varde={varden.namn}
          fel={fel.namn}
          autoComplete="name"
          onChange={(v) => andra("namn", v)}
          onBlur={() => lamna("namn")}
          disabled={skickar}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <Falt
            id="epost"
            typ="email"
            etikett="E-postadress"
            varde={varden.epost}
            fel={fel.epost}
            autoComplete="email"
            inputMode="email"
            onChange={(v) => andra("epost", v)}
            onBlur={() => lamna("epost")}
            disabled={skickar}
          />
          <Falt
            id="telefon"
            typ="tel"
            etikett="Telefonnummer"
            valfritt
            varde={varden.telefon}
            fel={fel.telefon}
            autoComplete="tel"
            inputMode="tel"
            onChange={(v) => andra("telefon", v)}
            onBlur={() => lamna("telefon")}
            disabled={skickar}
          />
        </div>

        {/* Ämne */}
        <div>
          <label htmlFor="f-amne" className="block text-[0.9rem] font-semibold">
            Ämne
          </label>
          <select
            id="f-amne"
            name="amne"
            value={varden.amne}
            onChange={(e) => andra("amne", e.target.value)}
            onBlur={() => lamna("amne")}
            disabled={skickar}
            aria-invalid={Boolean(fel.amne)}
            aria-describedby={fel.amne ? "fel-amne" : undefined}
            className={cx(
              "mt-2 w-full appearance-none rounded-xs border bg-white px-3.5 py-3 text-[1rem] text-[#141A17] transition-colors disabled:opacity-60",
              fel.amne ? "border-[#B3261E]" : "border-[#C5C2B5] hover:border-[#9BA6A0]"
            )}
          >
            <option value="">Välj ämne</option>
            {amnesval.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          {fel.amne && <Felrad id="fel-amne">{fel.amne}</Felrad>}
        </div>

        {/* Meddelande */}
        <div>
          <label
            htmlFor="f-meddelande"
            className="block text-[0.9rem] font-semibold"
          >
            Meddelande
          </label>
          <textarea
            id="f-meddelande"
            name="meddelande"
            rows={7}
            value={varden.meddelande}
            onChange={(e) => andra("meddelande", e.target.value)}
            onBlur={() => lamna("meddelande")}
            disabled={skickar}
            maxLength={4000}
            aria-invalid={Boolean(fel.meddelande)}
            aria-describedby={
              fel.meddelande ? "fel-meddelande rakn-meddelande" : "rakn-meddelande"
            }
            className={cx(
              "mt-2 w-full rounded-xs border bg-white px-3.5 py-3 text-[1rem] leading-relaxed transition-colors disabled:opacity-60",
              fel.meddelande
                ? "border-[#B3261E]"
                : "border-[#C5C2B5] hover:border-[#9BA6A0]"
            )}
          />
          <div className="mt-1.5 flex items-start justify-between gap-4">
            {fel.meddelande ? (
              <Felrad id="fel-meddelande">{fel.meddelande}</Felrad>
            ) : (
              <span />
            )}
            <span
              id="rakn-meddelande"
              className="shrink-0 text-[0.8rem] text-[#55605A]"
            >
              {varden.meddelande.length} / 4000 tecken
            </span>
          </div>
        </div>

        {/* Honungsfälla – dold för människor, syns för robotar */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="f-webbplats">Lämna detta fält tomt</label>
          <input
            id="f-webbplats"
            name="webbplats"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={varden.webbplats}
            onChange={(e) => andra("webbplats", e.target.value)}
          />
        </div>

        {/* Samtycke */}
        <div>
          <div className="flex items-start gap-3">
            <input
              id="f-samtycke"
              name="samtycke"
              type="checkbox"
              checked={varden.samtycke}
              onChange={(e) => andra("samtycke", e.target.checked)}
              onBlur={() => lamna("samtycke")}
              disabled={skickar}
              aria-invalid={Boolean(fel.samtycke)}
              aria-describedby={fel.samtycke ? "fel-samtycke" : undefined}
              className={cx(
                "mt-[3px] size-[1.1rem] shrink-0 rounded-xs border accent-[#1178BE]",
                fel.samtycke ? "border-[#B3261E]" : "border-[#C5C2B5]"
              )}
            />
            <label
              htmlFor="f-samtycke"
              className="text-[0.9rem] leading-relaxed text-[#3A443E]"
            >
              Jag godkänner att {forening.kortnamn} hanterar mina uppgifter för
              att kunna svara på mitt meddelande.{" "}
              <a href="/integritetspolicy" className="lank">
                Läs hur vi hanterar personuppgifter
              </a>
              .
            </label>
          </div>
          {fel.samtycke && <Felrad id="fel-samtycke">{fel.samtycke}</Felrad>}
        </div>
      </div>

      <button type="submit" disabled={skickar} className="knapp knapp-primar mt-8 w-full sm:w-auto">
        {skickar && (
          <Loader2
            aria-hidden="true"
            className="size-4 animate-spin"
            strokeWidth={2.4}
          />
        )}
        {skickar ? "Skickar …" : "Skicka meddelande"}
      </button>

      <p aria-live="polite" className="sr-only">
        {skickar ? "Meddelandet skickas." : ""}
      </p>

      <p className="t-liten mt-5 max-w-[52ch] text-[#55605A]">
        Vi använder bara dina uppgifter för att svara på ditt meddelande. De
        delas aldrig vidare.
      </p>
    </form>
  );
}

/* ── Delkomponenter ──────────────────────────────────────────── */

function Felrad({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[0.85rem] text-[#8C1D18]">
      <AlertCircle
        aria-hidden="true"
        className="mt-[3px] size-3.5 shrink-0"
        strokeWidth={2.2}
      />
      {children}
    </p>
  );
}

function Falt({
  id,
  etikett,
  varde,
  fel,
  onChange,
  onBlur,
  typ = "text",
  valfritt = false,
  disabled = false,
  autoComplete,
  inputMode,
}: {
  id: string;
  etikett: string;
  varde: string;
  fel?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  typ?: string;
  valfritt?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  inputMode?: "email" | "tel" | "text";
}) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="block text-[0.9rem] font-semibold">
        {etikett}
        {valfritt && (
          <span className="ml-2 font-normal text-[#55605A]">(valfritt)</span>
        )}
      </label>
      <input
        id={`f-${id}`}
        name={id}
        type={typ}
        value={varde}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(fel)}
        aria-describedby={fel ? `fel-${id}` : undefined}
        className={cx(
          "mt-2 w-full rounded-xs border bg-white px-3.5 py-3 text-[1rem] transition-colors disabled:opacity-60",
          fel ? "border-[#B3261E]" : "border-[#C5C2B5] hover:border-[#9BA6A0]"
        )}
      />
      {fel && <Felrad id={`fel-${id}`}>{fel}</Felrad>}
    </div>
  );
}
