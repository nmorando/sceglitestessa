import { NextResponse } from "next/server";
import { getSessione } from "@/lib/supabase/server";
import { FONTI, STATI, type Lead } from "@/lib/leads";

function cella(v: unknown) {
  const s = v == null ? "" : String(v);
  const sicura = /^[=+\-@]/.test(s) ? `'${s}` : s; // evita formule in Excel
  return `"${sicura.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const { supabase, admin } = await getSessione();
  if (!admin) return new NextResponse("Non autorizzato", { status: 401 });
  const p = new URL(request.url).searchParams;
  let query = supabase.from("leads").select("*").order("created_at", { ascending: false });
  const fonte = p.get("fonte");
  const stato = p.get("stato");
  if (fonte && FONTI[fonte]) query = query.eq("fonte", fonte);
  if (stato && STATI[stato]) query = query.eq("stato", stato);
  const { data } = await query;
  const righe = (data ?? []) as Lead[];
  const intestazione = ["Data", "Fonte", "Stato", "Nome", "Email", "Telefono", "Età", "Profilo quiz", "Punteggio", "Consenso", "Note", "Risposte"];
  const corpo = righe.map((l) =>
    [
      new Date(l.created_at).toLocaleString("it-IT", { timeZone: "Europe/Rome" }),
      FONTI[l.fonte],
      STATI[l.stato],
      l.nome,
      l.email,
      l.telefono,
      l.eta,
      l.profilo,
      l.punteggio,
      l.consenso_marketing ? "sì" : "no",
      l.note,
      Object.entries(l.risposte ?? {}).map(([d, r]) => `${d}: ${r}`).join(" | "),
    ]
      .map(cella)
      .join(";"),
  );
  const csv = "﻿" + [intestazione.map(cella).join(";"), ...corpo].join("\r\n");
  const oggi = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="lead-sceglitestessa-${oggi}.csv"`,
    },
  });
}
