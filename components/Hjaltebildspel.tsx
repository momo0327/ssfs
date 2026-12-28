"use client";

import { useCallback, useEffect, useState } from "react";
import { bilder } from "@/content/bilder";
import { Foto } from "@/components/Foto";

export type Bildspelsbild = { bild: keyof typeof bilder; rubrik: string };

const INTERVALL = 4000;

/**
 * Bildspel i startsidans hjältesektion. Bilden och rubriken byts tillsammans;
 * ingressen och knapparna står still, så att besökaren hinner läsa vad
 * föreningen gör även om bilderna rullar vidare.
 *
 * Bildspelet stannar när besökaren håller muspekaren över sektionen, när
 * något i den har tangentbordsfokus och när operativsystemet ber om mindre
 * rörelse. Punkterna under rubriken går att nå med tangentbord.
 */
export function Hjaltebildspel({
  slides,
  children,
}: {
  slides: Bildspelsbild[];
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [pausad, setPausad] = useState(false);
  const [mindreRorelse, setMindreRorelse] = useState(false);

  useEffect(() => {
    const fraga = window.matchMedia("(prefers-reduced-motion: reduce)");
    const uppdatera = () => setMindreRorelse(fraga.matches);
    uppdatera();
    fraga.addEventListener("change", uppdatera);
    return () => fraga.removeEventListener("change", uppdatera);
  }, []);

  const gaTill = useCallback(
    (n: number) =>
      setIndex(((n % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (pausad || mindreRorelse || slides.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVALL
    );
    return () => window.clearInterval(id);
  }, [pausad, mindreRorelse, slides.length]);

  return (
    <section
      className="pa-morkt relative isolate"
      aria-roledescription="bildspel"
      aria-label="Föreningens verksamhet"
      onFocusCapture={() => setPausad(true)}
      onBlurCapture={() => setPausad(false)}
    >
      {/* Bilderna ligger på varandra och tonas över. Bara den aktiva syns. */}
      {slides.map((s, i) => (
        <Foto
          key={s.bild}
          bild={bilder[s.bild]}
          priority={i === 0}
          overlay
          sizes="100vw"
          className={[
            "absolute inset-0 -z-10 transition-opacity duration-700 ease-out motion-reduce:transition-none",
            i === index ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ))}

      <div className="ram flex min-h-[clamp(32rem,84svh,46rem)] flex-col justify-end pb-16 pt-28 md:pb-24 md:pt-36">
        {/* Pausen gäller bara texten och knapparna. Bilden fyller hela
            sektionen, så en paus vid hovring där skulle i praktiken
            stoppa bildspelet så fort muspekaren låg stilla på sidan. */}
        <div
          className="intro max-w-[52rem]"
          onMouseEnter={() => setPausad(true)}
          onMouseLeave={() => setPausad(false)}
        >
          {/* Nyckeln byter ut noden vid varje bildbyte, så att rubriken
              tonas in på nytt i stället för att bara ersättas. */}
          <h1
            key={index}
            className="t-hero bildspel-rubrik whitespace-pre-line text-[#F7F7F4]"
          >
            {slides[index].rubrik}
          </h1>

          {children}

          {/* Punkterna visar var i bildspelet besökaren är och går att
              klicka och nå med tangentbord. */}
          {slides.length > 1 ? (
            <div className="mt-10 flex items-center gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.bild}
                  type="button"
                  onClick={() => gaTill(i)}
                  aria-label={`Visa bild ${i + 1} av ${slides.length}`}
                  aria-current={i === index}
                  className={[
                    "h-1.5 rounded-xs transition-all duration-300 motion-reduce:transition-none",
                    i === index
                      ? "w-9 bg-[#F7F7F4]"
                      : "w-4 bg-[#F7F7F4]/40 hover:bg-[#F7F7F4]/70",
                  ].join(" ")}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
