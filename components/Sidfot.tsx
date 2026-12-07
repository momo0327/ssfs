import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { forening } from "@/content/forening";
import { sidfotGenvagar } from "@/content/navigation";
import { Logotyp } from "./Logotyp";
import { Platshallare } from "./Platshallare";

/** Året i copyrightraden. Uppdateras automatiskt vid varje ny byggnation. */
const ar = new Date().getFullYear();

export function Sidfot() {
  return (
    <footer className="pa-morkt mt-auto">
      <div className="ram py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Identitet */}
          <div className="md:col-span-5 lg:col-span-4">
            <Logotyp variant="ljus" className="h-11 w-auto" />
            <p className="mt-5 t-bred text-[1.15rem] font-bold leading-tight tracking-[-0.03em] text-[#F7F6F1]">
              {forening.namn}
            </p>
            <p className="t-liten mt-3 max-w-[30ch] text-[#A9B5AE]">
              Ideell förening. All verksamhet drivs av medlemmarnas eget arbete.
            </p>

            {forening.sociala.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {forening.sociala.map((s) => (
                  <li key={s.namn}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lank t-liten font-medium"
                    >
                      {s.platshallare ? (
                        <Platshallare>{s.namn}</Platshallare>
                      ) : (
                        s.namn
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Genvägar */}
          <nav
            aria-label="Sidfotsmeny"
            className="md:col-span-3 lg:col-span-3 lg:col-start-6"
          >
            <h2 className="text-[0.8rem] font-bold tracking-[0.04em] text-[#A9B5AE]">
              Genvägar
            </h2>
            <ul className="mt-4 space-y-2.5">
              {sidfotGenvagar.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="lank t-liten">
                    {l.titel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kontakt */}
          <div className="md:col-span-4">
            <h2 className="text-[0.8rem] font-bold tracking-[0.04em] text-[#A9B5AE]">
              Kontakt
            </h2>
            <ul className="mt-4 space-y-3.5 text-[#F7F6F1]">
              <li className="flex items-start gap-2.5">
                <Mail
                  aria-hidden="true"
                  className="mt-[3px] size-4 shrink-0 text-[#4FA8E0]"
                  strokeWidth={1.8}
                />
                <a href={`mailto:${forening.epost}`} className="lank t-liten break-all">
                  {forening.epostPlatshallare ? (
                    <Platshallare>{forening.epost}</Platshallare>
                  ) : (
                    forening.epost
                  )}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  aria-hidden="true"
                  className="mt-[3px] size-4 shrink-0 text-[#4FA8E0]"
                  strokeWidth={1.8}
                />
                <a
                  href={`tel:${forening.telefon.replace(/\s/g, "")}`}
                  className="lank t-liten"
                >
                  {forening.telefonPlatshallare ? (
                    <Platshallare>{forening.telefon}</Platshallare>
                  ) : (
                    forening.telefon
                  )}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="mt-[3px] size-4 shrink-0 text-[#4FA8E0]"
                  strokeWidth={1.8}
                />
                <address className="t-liten not-italic text-[#A9B5AE]">
                  {forening.adress.platshallare ? (
                    <Platshallare>
                      {forening.adress.gata}, {forening.adress.postnummer}{" "}
                      {forening.adress.ort}
                    </Platshallare>
                  ) : (
                    <>
                      {forening.adress.gata}
                      <br />
                      {forening.adress.postnummer} {forening.adress.ort}
                    </>
                  )}
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Nedre rad */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#2B4034] pt-6 text-[0.8rem] text-[#A9B5AE] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ar} {forening.namn}
          </p>
          <p>
            Organisationsnummer:{" "}
            {forening.organisationsnummerPlatshallare ? (
              <Platshallare>{forening.organisationsnummer}</Platshallare>
            ) : (
              forening.organisationsnummer
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
