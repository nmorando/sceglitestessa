import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PaginaModulo } from "@/components/forms/Pagina";
import BottoneGoogle from "./BottoneGoogle";
import { getSessione } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Accedi | Scegli Te Stessa" };

export default async function Login({ searchParams }: { searchParams: Promise<{ errore?: string; next?: string }> }) {
  const { user } = await getSessione();
  const { errore, next } = await searchParams;
  if (user) redirect(next?.startsWith("/") ? next : "/area-personale");
  return (
    <PaginaModulo sopratitolo="La tua area" titolo="Accedi a Scegli Te Stessa">
      <div className="bg-card border border-border p-8 md:p-10 space-y-6">
        <p className="body-md text-muted-foreground">
          Entra con il tuo account Google: ritrovi le tue richieste, i risultati del quiz e i prossimi passi del
          tuo percorso. Nessuna password da ricordare.
        </p>
        {errore && (
          <p className="font-body text-sm text-destructive">L&apos;accesso non è andato a buon fine. Riprova.</p>
        )}
        <BottoneGoogle next={next} />
      </div>
    </PaginaModulo>
  );
}
