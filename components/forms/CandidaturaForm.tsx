"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { Campo, Testo, Scelta, Trappola, Errore, NotaPrivacy, ConsensoDatiPersonali } from "./campi";
import { useUtente } from "./useUtente";

const DOMANDE = [
  { chiave: "area_persa", domanda: "In quale area della tua vita senti di esserti persa?", placeholder: "Raccontami dove senti il vuoto..." },
  { chiave: "blocco", domanda: "Cosa senti che oggi ti blocca davvero?", placeholder: "Descrivi la resistenza che senti..." },
  { chiave: "cambiamento", domanda: "Qual è la cosa che vorresti cambiare più di tutte?", placeholder: "Sii specifica, cosa sogni di trasformare?" },
  { chiave: "cosa_ti_ha_portata", domanda: "Cosa ti ha portata qui oggi?", placeholder: "Qual è stato il momento di svolta?" },
  { chiave: "perche_ora", domanda: "Perché senti che questo è il momento giusto per iniziare?", placeholder: "Cosa ti spinge a fare questo passo ora?" },
];

export default function CandidaturaForm() {
  const { utente, nome, email } = useUtente();
  const [pronta, setPronta] = useState<string>();
  const [invio, setInvio] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);
  const [fatto, setFatto] = useState(false);

  async function invia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("sito_web")) return setFatto(true);
    setInvio(true);
    setErrore(null);
    const risposte: Record<string, string> = {};
    DOMANDE.forEach((d) => (risposte[d.domanda] = String(f.get(d.chiave) || "").trim()));
    risposte["Sei pronta a metterti davvero al centro della tua vita?"] = pronta || "";
    const { error } = await createClient()
      .from("leads")
      .insert({
        fonte: "candidatura",
        nome: String(f.get("nome")).trim(),
        email: String(f.get("email")).trim().toLowerCase(),
        telefono: String(f.get("telefono") || "").trim() || null,
        eta: f.get("eta") ? Number(f.get("eta")) : null,
        risposte,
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
        <p className="body-md text-muted-foreground italic">Riconosciti, scegli te stessa, rinasci.</p>
        <p className="body-md text-muted-foreground">
          Leggerò personalmente la tua candidatura e ti risponderò al più presto.
        </p>
      </div>
    );

  return (
    <form onSubmit={invia} className="relative space-y-7">
      <div className="space-y-3 body-md text-muted-foreground">
        <p>
          Questo spazio è pensato per le donne che sentono di essersi perse vivendo troppo per approvazione,
          aspettative e paura del giudizio.
        </p>
        <p>
          Compila questo form con sincerità. Voglio capire chi sei, cosa stai vivendo e se questo percorso può
          davvero aiutarti.
        </p>
        <p className="italic">Ogni tua parola è custodita in uno spazio sicuro, di ascolto e senza giudizio.</p>
      </div>
      <Trappola />
      <Campo etichetta="Nome e cognome" name="nome" required defaultValue={nome} key={"n" + nome} placeholder="Il tuo nome e cognome" />
      <Campo etichetta="Email" name="email" type="email" required defaultValue={email} key={"e" + email} placeholder="Il tuo indirizzo email" />
      <div className="grid md:grid-cols-[2fr_1fr] gap-5">
        <Campo etichetta="Telefono" name="telefono" type="tel" required placeholder="+39 ..." />
        <Campo etichetta="Età" name="eta" type="number" min={18} max={99} required placeholder="La tua età" />
      </div>
      {DOMANDE.map((d) => (
        <Testo key={d.chiave} etichetta={d.domanda} name={d.chiave} required placeholder={d.placeholder} />
      ))}
      <Scelta
        nome="pronta"
        domanda="Sei pronta a metterti davvero al centro della tua vita?"
        valore={pronta}
        onChange={setPronta}
        opzioni={[
          { valore: "Sì, sono pronta.", etichetta: "Sì, sono pronta." },
          { valore: "Ho ancora dei dubbi, ma voglio parlarne.", etichetta: "Ho ancora dei dubbi, ma voglio parlarne." },
        ]}
      />
      <ConsensoDatiPersonali />
      <NotaPrivacy />
      <Errore testo={errore} />
      <Button type="submit" size="lg" disabled={invio} className="w-full md:w-auto">
        {invio ? "Invio in corso..." : "Invia la candidatura"}
      </Button>
    </form>
  );
}
