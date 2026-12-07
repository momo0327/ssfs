import Link from "next/link";
import { Sektion } from "@/components/Sektion";

export default function IckeFunnen() {
  return (
    <Sektion>
      <div className="ram">
        <p className="text-[0.82rem] font-semibold text-[#1178BE]">404</p>
        <h1 className="t-rubrik mt-3 max-w-[18ch]">
          Sidan finns inte här
        </h1>
        <p className="t-ingress matt mt-5">
          Adressen kan ha ändrats, eller så har sidan tagits bort. Prova att gå
          till startsidan eller hör av dig till föreningen.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="knapp knapp-primar">
            Till startsidan
          </Link>
          <Link href="/kontakt" className="knapp knapp-sekundar">
            Kontakta oss
          </Link>
        </div>
      </div>
    </Sektion>
  );
}
