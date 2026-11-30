import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessione } from "@/lib/supabase/server";
import { FONTI, formattaData, type Lead } from "@/lib/leads";
import { Testata, Badge } from "@/components/area/Testata";

export const metadata: Metadata = { title: "La tua area | Scegli Te Stessa" };
export const dynamic = "force-dynamic";

// Come l'utente vede lo stato della sua richiesta (diverso dalle etichette interne del CRM)
const STATO_UTENTE: Record<string, string> = {
  nuovo: "Ricevuta",
  contattata: "Ti ho scritto",
  in_valutazione: "In lettura",
  cliente: "Percorso attivo",
  archiviata: "Conclusa",
};

export default async function AreaPersonale() {
  const { supabase, user, admin } = await getSessione();
  if (!user) redirect("/login?next=/area-personale");

  const { data: profilo } = await supabase.from("profiles").select("nome, avatar_url").eq("id", user.id).maybeSingle();
  const { data } = await supabase
    .from("leads")
    .select("id, created_at, fonte, stato, profilo, punteggio")
    .or(`user_id.eq.${user.id},email.eq.${(user.email ?? "").toLowerCase()}`)
    .neq("fonte", "registrazione_google")
    .order("created_at", { ascending: false });
  const richieste = (data ?? []) as Pick<Lead, "id" | "created_at" | "fonte" | "stato" | "profilo" | "punteggio">[];
  const nome = (profilo?.nome || user.user_metadata?.full_name || "").split(" ")[0];
  const quiz = richieste.find((r) => r.fonte === "quiz_confini");
  const candidata = richieste.some((r) => r.fonte === "candidatura");

  return (
    <main className="min-h-screen bg-background">
      <Testata email={user.email} admin={admin} attiva="area" />
      <div className="max-w-4xl mx-auto px-6 py-14 space-y-12">
        <div className="flex items-center gap-5">
          {profilo?.avatar_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profilo.avatar_url} alt="" className="w-16 h-16 rounded-full border border-border" referrerPolicy="no-referrer" />
          )}
          <div>
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">La tua area</span>
            <h1 className="heading-lg text-foreground">Ciao{nome ? ` ${nome}` : ""}, bentornata.</h1>
          </div>
        </div>

        {quiz?.profilo && (
          <section className="bg-card border border-border p-8 space-y-3">
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">Il tuo profilo dal quiz</span>
            <p className="heading-md text-foreground">{quiz.profilo}</p>
            <Link href="/quiz-confini" className="font-body text-sm text-primary underline">
              Rifai il quiz
            </Link>
          </section>
        )}

        <section className="space-y-5">
          <h2 className="heading-md text-foreground">Le tue richieste</h2>
          {richieste.length === 0 ? (
            <p className="body-md text-muted-foreground">Non hai ancora inviato nessuna richiesta.</p>
          ) : (
            <ul className="divide-y divide-border border border-border bg-card">
              {richieste.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                  <div>
                    <p className="font-body font-semibold text-foreground">{FONTI[r.fonte]}</p>
                    <p className="font-body text-xs text-muted-foreground">{formattaData(r.created_at)}</p>
                  </div>
                  <Badge tono={r.stato}>{STATO_UTENTE[r.stato] ?? r.stato}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-5">
          <h2 className="heading-md text-foreground">I prossimi passi</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              !quiz && { href: "/quiz-confini", titolo: "Valuta i tuoi confini", testo: "10 domande, 3 minuti: scopri il tuo profilo." },
              !candidata && { href: "/candidatura", titolo: "Candidati al percorso", testo: "Raccontami chi sei e cosa vuoi cambiare." },
              { href: "/racconta", titolo: "Raccontami la tua storia", testo: "Uno spazio libero, senza giudizio." },
            ]
              .filter(Boolean)
              .map((c) => {
                const v = c as { href: string; titolo: string; testo: string };
                return (
                  <Link key={v.href} href={v.href} className="bg-card border border-border p-6 hover:border-primary transition-colors space-y-2">
                    <p className="font-heading text-xl text-foreground">{v.titolo}</p>
                    <p className="font-body text-sm text-muted-foreground">{v.testo}</p>
                    <p className="font-body text-xs tracking-widest uppercase text-primary pt-2">Inizia →</p>
                  </Link>
                );
              })}
          </div>
        </section>
      </div>
    </main>
  );
}
