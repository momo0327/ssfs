import { z } from "zod";

/**
 * Valideringsregler för kontaktformuläret.
 * Samma schema används i webbläsaren och på servern, så att reglerna
 * aldrig kan glida isär.
 */
export const kontaktSchema = z.object({
  namn: z
    .string()
    .trim()
    .min(2, "Skriv ditt för- och efternamn.")
    .max(100, "Namnet får vara högst 100 tecken."),

  epost: z
    .string()
    .trim()
    .min(1, "Fyll i din e-postadress.")
    .max(150, "E-postadressen får vara högst 150 tecken.")
    .email("Kontrollera e-postadressen. Den ska se ut så här: namn@exempel.se"),

  telefon: z
    .string()
    .trim()
    .max(30, "Telefonnumret får vara högst 30 tecken.")
    .refine(
      (v) => v === "" || /^[0-9+\-\s()]{6,30}$/.test(v),
      "Telefonnumret får bara innehålla siffror, mellanslag och tecknen + - ( )."
    )
    .optional()
    .or(z.literal("")),

  amne: z
    .string()
    .trim()
    .min(2, "Välj eller skriv ett ämne.")
    .max(120, "Ämnet får vara högst 120 tecken."),

  meddelande: z
    .string()
    .trim()
    .min(10, "Skriv ditt meddelande – minst 10 tecken.")
    .max(4000, "Meddelandet får vara högst 4 000 tecken."),

  samtycke: z.literal(true, {
    message: "Du behöver godkänna att vi hanterar dina uppgifter för att kunna skicka.",
  }),

  /** Dolt fält som bara ifylls av robotar. Granskas separat på servern. */
  webbplats: z.string().optional(),

  /** Tidsstämpel då formuläret öppnades, för att upptäcka robotar. */
  oppnad: z.coerce.number().optional(),
});

export type KontaktData = z.infer<typeof kontaktSchema>;

/** Ämnesval i formuläret. */
export const amnesval = [
  "Bli medlem",
  "Frågor om träningar",
  "Barn- och ungdomsverksamhet",
  "Bli ledare eller volontär",
  "Samarbete eller sponsring",
  "Övrigt",
] as const;
