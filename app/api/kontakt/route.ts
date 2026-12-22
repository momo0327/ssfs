import { NextResponse } from "next/server";
import { Resend } from "resend";
import { kontaktSchema } from "@/lib/kontaktSchema";
import { forening } from "@/content/forening";

/* ── Enkel takbegränsning per IP ─────────────────────────────────
   Håller tillbaka massutskick. Nollställs vid omstart, vilket räcker
   för en föreningswebbplats. Byt till Upstash/Redis vid behov.      */
const FONSTER_MS = 60 * 60 * 1000; // en timme
const MAX_PER_FONSTER = 5;
const traffar = new Map<string, number[]>();

function forManga(ip: string): boolean {
  const nu = Date.now();
  const tidigare = (traffar.get(ip) ?? []).filter((t) => nu - t < FONSTER_MS);
  tidigare.push(nu);
  traffar.set(ip, tidigare);

  // Städa bort gamla poster så att minnet inte växer
  if (traffar.size > 5000) {
    for (const [nyckel, lista] of traffar) {
      if (lista.every((t) => nu - t >= FONSTER_MS)) traffar.delete(nyckel);
    }
  }
  return tidigare.length > MAX_PER_FONSTER;
}

function avsandarIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "okand";
}

/** Skyddar mot rubrikinjektion i e-postens ämnesrad. */
function rensaRubrik(text: string): string {
  return text.replace(/[\r\n]+/g, " ").trim().slice(0, 150);
}

function textNod(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  // 1. Kontrollera att e-posttjänsten är konfigurerad INNAN något annat.
  //    Vi låtsas aldrig att ett meddelande har skickats.
  const apiNyckel = process.env.RESEND_API_KEY;
  const mottagare = process.env.KONTAKT_MOTTAGARE;
  const avsandare = process.env.KONTAKT_AVSANDARE;

  if (!apiNyckel || !mottagare || !avsandare) {
    console.error(
      "Kontaktformuläret är inte konfigurerat. Saknade miljövariabler:",
      [
        !apiNyckel && "RESEND_API_KEY",
        !mottagare && "KONTAKT_MOTTAGARE",
        !avsandare && "KONTAKT_AVSANDARE",
      ].filter(Boolean).join(", ")
    );
    return NextResponse.json(
      {
        ok: false,
        fel: "epost_ej_konfigurerad",
        meddelande:
          "Formuläret är inte färdigkopplat ännu, så meddelandet kunde inte skickas. Mejla föreningen direkt så hjälper vi dig.",
      },
      { status: 503 }
    );
  }

  // 2. Takbegränsning
  const ip = avsandarIp(req);
  if (forManga(ip)) {
    return NextResponse.json(
      {
        ok: false,
        fel: "for_manga_forsok",
        meddelande:
          "Du har skickat flera meddelanden på kort tid. Vänta en stund och försök igen.",
      },
      { status: 429 }
    );
  }

  // 3. Tolka och validera
  let rad: unknown;
  try {
    rad = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, fel: "ogiltig_begaran", meddelande: "Något gick fel. Försök igen." },
      { status: 400 }
    );
  }

  // 3b. Skräppostskydd före validering: dolt fält ifyllt, eller skickat
  //     orimligt snabbt. Svaret ser ut som ett lyckat utfall, så att robotar
  //     inte får veta att de blev stoppade.
  const ravarden = (rad ?? {}) as Record<string, unknown>;
  const honungsfalla =
    typeof ravarden.webbplats === "string" && ravarden.webbplats.trim() !== "";
  const skickatSnabbt =
    typeof ravarden.oppnad === "number" && Date.now() - ravarden.oppnad < 2500;

  if (honungsfalla || skickatSnabbt) {
    console.warn("Kontaktformulär: misstänkt skräppost avvisad.", {
      honungsfalla,
      skickatSnabbt,
    });
    return NextResponse.json({ ok: true });
  }

  const resultat = kontaktSchema.safeParse(rad);
  if (!resultat.success) {
    const faltfel: Record<string, string> = {};
    for (const i of resultat.error.issues) {
      const nyckel = String(i.path[0] ?? "formular");
      if (!faltfel[nyckel]) faltfel[nyckel] = i.message;
    }
    return NextResponse.json(
      {
        ok: false,
        fel: "valideringsfel",
        faltfel,
        meddelande: "Kontrollera uppgifterna nedan och försök igen.",
      },
      { status: 400 }
    );
  }

  const data = resultat.data;

  // 4. Skicka
  const resend = new Resend(apiNyckel);
  const amne = rensaRubrik(data.amne);

  const text = [
    `Nytt meddelande via kontaktformuläret på ${forening.kortnamn}:s webbplats.`,
    "",
    `Namn:     ${data.namn}`,
    `E-post:   ${data.epost}`,
    `Telefon:  ${data.telefon?.trim() || "– (ej angivet)"}`,
    `Ämne:     ${amne}`,
    "",
    "Meddelande:",
    data.meddelande,
    "",
    "——",
    "Svara direkt på det här mejlet för att svara avsändaren.",
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#141A17;line-height:1.6;max-width:640px">
      <p style="margin:0 0 20px;font-size:13px;color:#55605A">
        Nytt meddelande via kontaktformuläret på ${textNod(forening.kortnamn)}:s webbplats.
      </p>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        <tr><td style="padding:7px 14px 7px 0;color:#55605A;vertical-align:top;white-space:nowrap">Namn</td><td style="padding:7px 0"><strong>${textNod(data.namn)}</strong></td></tr>
        <tr><td style="padding:7px 14px 7px 0;color:#55605A;vertical-align:top">E-post</td><td style="padding:7px 0"><a href="mailto:${textNod(data.epost)}" style="color:#1178BE">${textNod(data.epost)}</a></td></tr>
        <tr><td style="padding:7px 14px 7px 0;color:#55605A;vertical-align:top">Telefon</td><td style="padding:7px 0">${textNod(data.telefon?.trim() || "– (ej angivet)")}</td></tr>
        <tr><td style="padding:7px 14px 7px 0;color:#55605A;vertical-align:top">Ämne</td><td style="padding:7px 0">${textNod(amne)}</td></tr>
      </table>
      <p style="margin:24px 0 8px;color:#55605A;font-size:13px">Meddelande</p>
      <div style="border-left:3px solid #1178BE;padding:4px 0 4px 16px;white-space:pre-wrap;font-size:15px">${textNod(data.meddelande)}</div>
      <p style="margin:28px 0 0;font-size:12px;color:#55605A;border-top:1px solid #D8D5C9;padding-top:14px">
        Svara direkt på det här mejlet för att svara avsändaren.
      </p>
    </div>`;

  const mottagarlista = mottagare
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);

  if (mottagarlista.length === 0) {
    console.error(
      "KONTAKT_MOTTAGARE innehåller ingen giltig e-postadress."
    );
    return NextResponse.json(
      {
        ok: false,
        fel: "epost_ej_konfigurerad",
        meddelande:
          "Formuläret är inte färdigkopplat ännu, så meddelandet kunde inte skickas. Mejla föreningen direkt så hjälper vi dig.",
      },
      { status: 503 }
    );
  }

  try {
    const { error } = await resend.emails.send({
      from: avsandare,
      to: mottagarlista,
      replyTo: data.epost,
      subject: `[Webbformulär] ${amne} – ${data.namn}`,
      text,
      html,
    });

    // Resend kastar inte vid avvisat utskick – felet kommer i svaret.
    // Utan den här kontrollen skulle formuläret visa en falsk bekräftelse.
    if (error) {
      console.error("Resend kunde inte skicka meddelandet:", error);
      return NextResponse.json(
        {
          ok: false,
          fel: "sandning_misslyckades",
          meddelande:
            "Meddelandet kunde inte skickas just nu. Försök igen om en stund, eller mejla föreningen direkt.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    // Nätverksfel eller liknande – Resend rapporterar avvisade utskick
    // i svarets `error` ovan, inte som undantag.
    console.error("Oväntat fel vid utskick av kontaktmeddelande:", e);

    return NextResponse.json(
      {
        ok: false,
        fel: "sandning_misslyckades",
        meddelande:
          "Meddelandet kunde inte skickas just nu. Försök igen om en stund, eller mejla föreningen direkt.",
      },
      { status: 502 }
    );
  }
}
