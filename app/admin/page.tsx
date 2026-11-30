import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessione } from "@/lib/supabase/server";
import { FONTI, STATI, formattaData, type Lead } from "@/lib/leads";
import { Testata, Badge } from "@/components/area/Testata";

export const metadata: Metadata = { title: "Pannello admin | Scegli Te Stessa", robots: { index: false } };
export const dynamic = "force-dynamic";

type Filtri = { fonte?: string; stato?: string; q?: string };

export default async function Admin({ searchParams }: { searchParams: Promise<Filtri> }) {
  const { supabase, user, admin } = await getSessione();
  if (!user) redirect("/login?next=/admin");
  if (!admin) redirect("/area-personale");
  const { fonte, stato, q } = await searchParams;

  const { data: tutti } = await supabase.from("leads").select("fonte, stato, created_at");
  const conteggi = { totale: 0, nuovi: 0, settimana: 0, perFonte: {} as Record<string, number> };
  const unaSettimanaFa = Date.now() - 7 * 864e5;
  for (const l of tutti ?? []) {
    conteggi.totale++;
    if (l.stato === "nuovo") conteggi.nuovi++;
    if (new Date(l.created_at).getTime() > unaSettimanaFa) conteggi.settimana++;
    conteggi.perFonte[l.fonte] = (conteggi.perFonte[l.fonte] ?? 0) + 1;
  }

  let query = supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(500);
  if (fonte && FONTI[fonte]) query = query.eq("fonte", fonte);
  if (stato && STATI[stato]) query = query.eq("stato", stato);
  if (q?.trim()) {
    const t = q.trim().replace(/[,()%]/g, " ");
    query = query.or(`nome.ilike.%${t}%,email.ilike.%${t}%,telefono.ilike.%${t}%`);
  }
  const { data } = await query;
  const leads = (data ?? []) as Lead[];

  const link = (extra: Filtri) => {
    const p = new URLSearchParams();
    const v = { fonte, stato, q, ...extra };
    Object.entries(v).forEach(([k, val]) => val && p.set(k, val));
    const s = p.toString();
    return s ? `/admin?${s}` : "/admin";
  };
  const chip = (on: boolean) =>
    `px-3 py-1.5 font-body text-xs border transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary"}`;

  return (
    <main className="min-h-screen bg-background">
      <Testata email={user.email} admin attiva="admin" />
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">CRM</span>
            <h1 className="heading-lg text-foreground">I tuoi lead</h1>
          </div>
          <a href={`/admin/esporta${link({}).replace("/admin", "")}`} className="font-body text-xs tracking-widest uppercase text-primary underline">
            Scarica in Excel (CSV)
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["Totale lead", conteggi.totale],
            ["Da gestire", conteggi.nuovi],
            ["Ultimi 7 giorni", conteggi.settimana],
            ["Candidature", conteggi.perFonte.candidatura ?? 0],
          ].map(([t, n]) => (
            <div key={t} className="bg-card border border-border p-5">
              <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">{t}</p>
              <p className="font-heading text-4xl text-foreground mt-1">{n}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <form className="flex gap-2" action="/admin">
            {fonte && <input type="hidden" name="fonte" value={fonte} />}
            {stato && <input type="hidden" name="stato" value={stato} />}
            <input
              name="q"
              defaultValue={q}
              placeholder="Cerca per nome, email o telefono"
              className="flex-1 bg-card border border-border px-4 py-2.5 font-body text-sm focus:outline-none focus:border-primary"
            />
            <button className="px-5 bg-primary text-primary-foreground font-body text-xs uppercase tracking-widest">Cerca</button>
          </form>
          <div className="flex flex-wrap gap-2">
            <Link href={link({ fonte: undefined })} className={chip(!fonte)}>Tutte le fonti</Link>
            {Object.entries(FONTI).map(([k, v]) => (
              <Link key={k} href={link({ fonte: k })} className={chip(fonte === k)}>
                {v} ({conteggi.perFonte[k] ?? 0})
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={link({ stato: undefined })} className={chip(!stato)}>Tutti gli stati</Link>
            {Object.entries(STATI).map(([k, v]) => (
              <Link key={k} href={link({ stato: k })} className={chip(stato === k)}>{v}</Link>
            ))}
          </div>
        </div>

        {leads.length === 0 ? (
          <p className="body-md text-muted-foreground">Nessun lead con questi filtri.</p>
        ) : (
          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full font-body text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                  <th className="px-4 py-3 font-semibold">Data</th>
                  <th className="px-4 py-3 font-semibold">Nome</th>
                  <th className="px-4 py-3 font-semibold">Contatti</th>
                  <th className="px-4 py-3 font-semibold">Fonte</th>
                  <th className="px-4 py-3 font-semibold">Stato</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-secondary/30">
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{formattaData(l.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/lead/${l.id}`} className="font-semibold text-foreground hover:text-primary underline-offset-4 hover:underline">
                        {l.nome || "(senza nome)"}
                      </Link>
                      {l.profilo && <p className="text-xs text-muted-foreground">{l.profilo}</p>}
                    </td>
                    <td className="px-4 py-3">
                      {l.email && <p>{l.email}</p>}
                      {l.telefono && <p className="text-muted-foreground">{l.telefono}</p>}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{FONTI[l.fonte]}</td>
                    <td className="px-4 py-3"><Badge tono={l.stato}>{STATI[l.stato]}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
