"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  huvudmeny,
  menyHandling,
  menyHandlingSekundar,
} from "@/content/navigation";
import { Ordmarke } from "./Logotyp";
import { cx } from "@/lib/format";

export function Sidhuvud() {
  const [oppen, setOppen] = useState(false);
  const [scrollad, setScrollad] = useState(false);
  const sokvag = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const knappRef = useRef<HTMLButtonElement>(null);

  // Stäng menyn vid sidbyte
  useEffect(() => {
    setOppen(false);
  }, [sokvag]);

  // Lås bakgrundsrullning när menyn är öppen
  useEffect(() => {
    document.body.style.overflow = oppen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [oppen]);

  // Escape stänger, fokus hålls kvar i panelen
  useEffect(() => {
    if (!oppen) return;

    function vidTangent(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOppen(false);
        knappRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const fokuserbara = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (fokuserbara.length === 0) return;
      const forst = fokuserbara[0];
      const sist = fokuserbara[fokuserbara.length - 1];

      if (e.shiftKey && document.activeElement === forst) {
        e.preventDefault();
        sist.focus();
      } else if (!e.shiftKey && document.activeElement === sist) {
        e.preventDefault();
        forst.focus();
      }
    }

    document.addEventListener("keydown", vidTangent);
    // Flytta fokus in i panelen när den öppnas
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    }, 60);

    return () => {
      document.removeEventListener("keydown", vidTangent);
      window.clearTimeout(t);
    };
  }, [oppen]);

  // Hårfin linje under huvudet först när sidan rullats
  useEffect(() => {
    function vidScroll() {
      setScrollad(window.scrollY > 8);
    }
    vidScroll();
    window.addEventListener("scroll", vidScroll, { passive: true });
    return () => window.removeEventListener("scroll", vidScroll);
  }, []);

  const aktiv = (href: string) =>
    href === "/" ? sokvag === "/" : sokvag.startsWith(href);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-50 bg-[#F7F7F4]/95 backdrop-blur-[2px] transition-[border-color] duration-200",
          scrollad ? "border-b border-[#D7DCE4]" : "border-b border-transparent"
        )}
      >
        <div className="ram flex h-[4.5rem] items-center justify-between gap-4 md:h-[5.25rem]">
          <Link
            href="/"
            className="-m-1 rounded-xs p-1"
            aria-label="SSFS – till startsidan"
          >
            <Ordmarke />
          </Link>

          {/* Skrivbordsmeny */}
          <nav aria-label="Huvudmeny" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {huvudmeny.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={aktiv(l.href) ? "page" : undefined}
                    className={cx(
                      "relative block px-3 py-2 text-[0.9375rem] font-medium transition-colors",
                      aktiv(l.href)
                        ? "text-[#10192B]"
                        : "text-[#515C6E] hover:text-[#10192B]"
                    )}
                  >
                    {l.titel}
                    {aktiv(l.href) && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-px h-[2px] bg-[#1178BE]"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={menyHandlingSekundar.href}
              className="knapp knapp-sekundar hidden !px-5 !py-2.5 lg:inline-flex"
            >
              {menyHandlingSekundar.titel}
            </Link>

            <Link
              href={menyHandling.href}
              className="knapp knapp-primar hidden !px-5 !py-2.5 lg:inline-flex"
            >
              {menyHandling.titel}
            </Link>

            <button
              ref={knappRef}
              type="button"
              onClick={() => setOppen((v) => !v)}
              aria-expanded={oppen}
              aria-controls="mobilmeny"
              className="-mr-2 inline-flex items-center gap-2 rounded-xs p-2 text-[#10192B] lg:hidden"
            >
              <span className="text-[0.9rem] font-medium">
                {oppen ? "Stäng" : "Meny"}
              </span>
              {oppen ? (
                <X aria-hidden="true" className="size-5" strokeWidth={1.9} />
              ) : (
                <Menu aria-hidden="true" className="size-5" strokeWidth={1.9} />
              )}
              <span className="sr-only">
                {oppen ? "Stäng menyn" : "Öppna menyn"}
              </span>
            </button>
          </div>
        </div>

      </header>

      {/* Mobilmeny – ligger utanför <header> eftersom headerns backdrop-filter
          annars skapar ett nytt containing block och klipper den fasta panelen. */}
      <div
        id="mobilmeny"
        ref={panelRef}
        hidden={!oppen}
        className="pa-morkt fixed left-0 right-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto overscroll-contain lg:hidden"
      >
        {/* Stäng menyn när någon länk i den klickas. Sidbytet räcker inte:
            "Bli medlem" och "Kontakta oss" leder båda till /kontakt och
            skiljs bara åt av frågetecknet, så sökvägen ändras inte och
            menyn skulle annars bli stående öppen. */}
        <nav
          aria-label="Huvudmeny, mobil"
          className="ram py-6"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOppen(false);
          }}
        >
          <ul className="divide-y divide-[#263C5C] border-y border-[#263C5C]">
            {huvudmeny.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={aktiv(l.href) ? "page" : undefined}
                  className={cx(
                    "flex items-baseline gap-3 py-4 t-bred text-[1.6rem] font-bold tracking-[-0.03em]",
                    aktiv(l.href) ? "text-[#4FA8E0]" : "text-[#F7F7F4]"
                  )}
                >
                  {aktiv(l.href) && (
                    <span
                      aria-hidden="true"
                      className="h-[1.1em] w-[3px] shrink-0 translate-y-[0.14em] bg-[#4FA8E0]"
                    />
                  )}
                  {l.titel}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href={menyHandlingSekundar.href}
              className="knapp knapp-kontur-ljus w-full"
            >
              {menyHandlingSekundar.titel}
            </Link>
            <Link href={menyHandling.href} className="knapp knapp-primar w-full">
              {menyHandling.titel}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
