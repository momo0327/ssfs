import { Oppning } from "./Sektion";

/** Enhetlig sidtopp för undersidorna. */
export function Sidtopp({
  etikett,
  rubrik,
  ingress,
}: {
  etikett?: string;
  rubrik: string;
  ingress?: string;
}) {
  return (
    <div className="pa-morkt">
      <div className="ram pb-12 pt-12 md:pb-16 md:pt-16">
        <Oppning
          som="h1"
          ljus
          etikett={etikett}
          rubrik={rubrik}
          ingress={ingress}
        />
      </div>
    </div>
  );
}
