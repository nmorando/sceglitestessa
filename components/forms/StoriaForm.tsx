"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { Campo, Testo, Trappola, Errore, NotaPrivacy, ConsensoDatiPersonali } from "./campi";
import { useUtente } from "./useUtente";

export default function StoriaForm() {
  const { utente, nome, email } = useUtente();
  const [invio, setInvio] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);
  const [fatto, setFatto] = useState(false);

  async function invia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("sito_web")) return setFatto(true);
    setInvio(true);
    setErrore(null);
    const mail = String(f.get("email") || "").trim().toLowerCase();
    const { error } = await createClient()
      .from("leads")
      .insert({
        fonte: "storia",
        nome: String(f.get("nome") || "").trim() || null,
        email: mail || null,
        risposte: { "La sua storia": String(f.get("storia")).trim() },
        consenso_marketing: !!mail,
        user_id: utente?.id ?? null,
      });
    setInvio(false);
    if (error) return setErrore("Qualcosa non ha funzionato. Riprova tra un attimo.");
    setFatto(true);
  }

  if (fatto)
    return (
      <div className="bg-card border border-border p-8 md:p-10 space-y-4">
        <p className="heading-md text-foreground">Grazie per aver condiviso una parte di te.</p>
        <p className="body-md text-muted-foreground">Leggerò personalmente ogni messaggio.</p>
      </div>
    );

  return (
    <form onSubmit={invia} className="relative space-y-7">
      <div className="space-y-3 body-md text-muted-foreground">
        <p>Forse anche tu, per tanto tempo, hai vissuto mettendo gli altri davanti a te stessa.</p>
        <p>Forse nessuno ti ha mai chiesto davvero come stai.</p>
        <p>Questo può essere il primo posto in cui smetti di sentirti sbagliata.</p>
        <p>Se ti sei rivista in queste parole… questo spazio è anche tuo.</p>
      </div>
      <Trappola />
      <Campo etichetta="Come vuoi firmarti?" name="nome" defaultValue={nome} key={"n" + nome} placeholder="Il tuo nome..." />
      <Testo
        etichetta="Raccontami liberamente quello che stai vivendo in questo momento."
        name="storia"
        required
        rows={8}
        placeholder="Scrivi qui..."
      />
      <Campo
        etichetta="Se vuoi rimanere in contatto con me, puoi lasciare qui la tua email."
        name="email"
        type="email"
        defaultValue={email}
        key={"e" + email}
        placeholder="La tua email..."
      />
      <ConsensoDatiPersonali />
      <NotaPrivacy />
      <Errore testo={errore} />
      <Button type="submit" size="lg" disabled={invio} className="w-full md:w-auto">
        {invio ? "Invio in corso..." : "Invia"}
      </Button>
    </form>
  );
}
