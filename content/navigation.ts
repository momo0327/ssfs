/**
 * Huvudmenyn och sidfotens länkar.
 * Lägg till en sida genom att lägga till en rad här och skapa motsvarande sida.
 */

export type NavLank = { titel: string; href: string };

export const huvudmeny: NavLank[] = [
  { titel: "Hem", href: "/" },
  { titel: "Om oss", href: "/om-oss" },
  { titel: "Verksamhet", href: "/verksamhet" },
  { titel: "Nyheter", href: "/nyheter" },
  { titel: "Bli medlem", href: "/bli-medlem" },
  { titel: "Kontakta oss", href: "/kontakt" },
];

/** Den tydliga handlingsuppmaningen i menyraden. */
export const menyHandling: NavLank = { titel: "Bli medlem", href: "/bli-medlem" };

export const sidfotGenvagar: NavLank[] = [
  { titel: "Om oss", href: "/om-oss" },
  { titel: "Verksamhet", href: "/verksamhet" },
  { titel: "Nyheter", href: "/nyheter" },
  { titel: "Bli medlem", href: "/bli-medlem" },
  { titel: "Kontakta oss", href: "/kontakt" },
  { titel: "Integritetspolicy", href: "/integritetspolicy" },
];
