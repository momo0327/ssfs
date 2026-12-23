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
  { titel: "Varför bli medlem", href: "/bli-medlem" },
];

/**
 * Den tydliga handlingsuppmaningen i menyraden.
 *
 * Den leder till kontaktsidan, eftersom det är där ett medlemskap börjar:
 * man hör av sig till föreningen. Knappen ersätter därför en egen
 * menylänk till kontaktsidan i huvudmenyn.
 */
export const menyHandling: NavLank = {
  titel: "Bli medlem",
  href: "/kontakt?amne=medlem",
};

/** Sekundär knapp bredvid handlingsuppmaningen, samma mål. */
export const menyHandlingSekundar: NavLank = {
  titel: "Kontakta oss",
  href: "/kontakt",
};

export const sidfotGenvagar: NavLank[] = [
  { titel: "Om oss", href: "/om-oss" },
  { titel: "Verksamhet", href: "/verksamhet" },
  { titel: "Nyheter", href: "/nyheter" },
  { titel: "Varför bli medlem", href: "/bli-medlem" },
  { titel: "Kontakta oss", href: "/kontakt" },
  { titel: "Integritetspolicy", href: "/integritetspolicy" },
];
