import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSessione } from "@/lib/supabase/server";
import { FONTI, STATI, formattaData, type Lead } from "@/lib/leads";
import { Testata, Badge } from "@/components/area/Testata";
import { aggiornaLead, eliminaLead } from "../../azioni";

export const metadata: Metadata = { title: "Lead | Pannello admin", robots: { index: false } };
export const dynamic = "force-dynamic";

function whatsapp(tel: string) {
  let n = tel.replace(/[^\d+]/g, "");
  if (n.startsWith("+")) n = n.slice(1);
  else if (n.startsWith("00")) n = n.slice(2);
  else if (n.startsWith("3")) n = "39" + n;
  return `https://wa.me/${n}`;
}

export default async function SchedaLead({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ salvato?: string }>;
}) {
  const { supabase, user, admin } = await getSessione();
  if (!user) redirect("/login?next=/admin");
  if (!admin) redirect("/area-personale");
  const { id } = await params;
  const { salvato } = await searchParams;
  const { data } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const l = data as Lead;

  const { data: altre } = l.email
    ? await supabase
        .from("leads")
        .select("id, fonte, created_at")
        .ilike("email", l.email)
        .neq("id", l.id)
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <main className="min-h-screen bg-background">
      <Testata email={user.email} admin attiva="admin" />
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <Link href="/admin" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-primary">
          ← Tutti i lead
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">{FONTI[l.fonte]}</span>
            <h1 className="heading-lg text-foreground">{l.nome || "(senza nome)"}</h1>
            <p className="font-body text-sm text-muted-foreground">Arrivata il {formattaData(l.created_at)}</p>
          </div>
          <Badge tono={l.stato}>{STATI[l.stato]}</Badge>
        </div>

        <section className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border p-6 space-y-2 font-body text-sm">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Contatti</p>
            {l.email && (
              <p>
                <a className="text-primary underline" href={`mailto:${l.email}`}>{l.email}</a>
              </p>
            )}
            {l.telefono && (
              <p>
                {l.telefono} ·{" "}
                <a className="text-primary underline" href={whatsapp(l.telefono)} target="_blank" rel="noreferrer">
                  Scrivi su WhatsApp
                </a>
              </p>
            )}
            {l.eta && <p>Età: {l.eta}</p>}
            <p className="text-muted-foreground">
              Consenso comunicazioni: {l.consenso_marketing ? "sì" : "no"} · {l.user_id ? "Ha un account Google" : "Senza account"}
            </p>
          </div>
          {l.profilo && (
            <div className="bg-card border border-border p-6 space-y-2">
              <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">Risultato quiz</p>
              <p className="heading-md text-foreground">{l.profilo}</p>
              <p className="font-body text-sm text-muted-foreground">Punteggio {l.punteggio} su 30</p>
            </div>
          )}
        </section>

        {Object.keys(l.risposte ?? {}).length > 0 && (
          <section className="space-y-4">
            <h2 className="heading-md text-foreground">Le sue risposte</h2>
            <dl className="bg-card border border-border divide-y divide-border">
              {Object.entries(l.risposte).map(([d, r]) => (
                <div key={d} className="p-5 space-y-1">
                  <dt className="font-body text-sm font-semibold text-foreground">{d}</dt>
                  <dd className="font-body text-sm text-muted-foreground whitespace-pre-wrap">{String(r) || "—"}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="heading-md text-foreground">Gestione</h2>
          <form action={aggiornaLead} className="bg-card border border-border p-6 space-y-5">
            <input type="hidden" name="id" value={l.id} />
            <label className="block space-y-2">
              <span className="font-body text-sm font-semibold">Stato</span>
              <select
                name="stato"
                defaultValue={l.stato}
                className="w-full bg-background border border-border px-4 py-2.5 font-body text-sm focus:outline-none focus:border-primary"
              >
                {Object.entries(STATI).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-2">
              <span className="font-body text-sm font-semibold">Note private (le vedi solo tu)</span>
              <textarea
                name="note"
                rows={5}
                defaultValue={l.note ?? ""}
                className="w-full bg-background border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary"
              />
            </label>
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 bg-primary text-primary-foreground font-body text-xs uppercase tracking-widest">
                Salva
              </button>
              {salvato && <span className="font-body text-sm text-emerald-700">Salvato ✓</span>}
            </div>
          </form>
        </section>

        {altre && altre.length > 0 && (
          <section className="space-y-3">
            <h2 className="heading-md text-foreground">Altre richieste della stessa persona</h2>
            <ul className="bg-card border border-border divide-y divide-border">
              {altre.map((a) => (
                <li key={a.id} className="px-5 py-3 font-body text-sm">
                  <Link href={`/admin/lead/${a.id}`} className="text-primary underline">{FONTI[a.fonte]}</Link>
                  <span className="text-muted-foreground"> · {formattaData(a.created_at)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <form action={eliminaLead} className="pt-6 border-t border-border">
          <input type="hidden" name="id" value={l.id} />
          <button className="font-body text-xs uppercase tracking-widest text-destructive underline">
            Elimina definitivamente questo lead
          </button>
        </form>
      </div>
    </main>
  );
}
