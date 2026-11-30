"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { Campo, Scelta, Trappola, Errore, NotaPrivacy } from "./campi";
import { useUtente } from "./useUtente";

const DOMANDE = [
  "Faccio fatica a dire no a richieste extra di tempo/aiuto.",
  "Mi scuso anche quando non ho fatto nulla di sbagliato.",
  "Accetto impegni che non voglio per evitare conflitti.",
  "Controllo spesso il telefono per rispondere subito “per dovere”.",
  "Mi sento in colpa quando metto prima i miei bisogni.",
  "Le mie regole cambiano a seconda di chi ho davanti.",
  "Nelle chat di famiglia/lavoro/relazioni personali mi sento “obbligata” a essere sempre disponibile.",
  "Evito di chiarire perché temo di sembrare aggressiva e quindi non affronto le situazioni “scomode”.",
  "Dico “sì” e poi cerco scuse per tirarmi indietro.",
  "Dopo aver messo un limite, passo ore a rimuginare e sentirmi in colpa.",
];

const OPZIONI = [
  { valore: "0", etichetta: "Mai" },
  { valore: "1", etichetta: "Raramente" },
  { valore: "2", etichetta: "Spesso" },
  { valore: "3", etichetta: "Quasi sempre" },
];

const GUIDA = "https://www.canva.com/design/DAHL-MaHplU/OTkqfDN9bi1dodUmgkXuDw/view";

const PROFILI = {
  Deboli: {
    testo:
      "Hai bisogno di costruire fondamenta solide. La tua energia è preziosa: proteggila imparando a dire di no senza sentirti in colpa.",
    sfida: "Scegli una richiesta ricorrente a cui dire “no” una volta sola. Non serve una lunga spiegazione.",
    script: "“In questo periodo non posso prendere altri impegni, preferisco far bene quello che ho già in carico.”",
  },
  Incostanti: {
    testo:
      "Hai basi buone, ma la costanza è la chiave. I tuoi confini vacillano quando ti senti sotto pressione.",
    sfida: "Ripeti lo stesso limite 2-3 volte senza cambiare versione. La coerenza crea rispetto.",
    script: "“Ti rispondo domani entro le 12:00. Ora chiudo per oggi, ci sentiamo al rientro.”",
  },
  Sani: {
    testo:
      "Ottimo lavoro! Stai proteggendo bene il tuo tempo e la tua energia. Il prossimo passo è mantenere questa rotta anche nei contesti più sfidanti.",
    sfida: "Identifica l'area dove fai più fatica (lavoro o famiglia) e definisci una regola chiara in anticipo.",
    script: "“D’ora in poi non sono disponibile nei weekend. Se serve, ci aggiorniamo lunedì.”",
  },
} as const;

type Profilo = keyof typeof PROFILI;

function calcolaProfilo(punteggio: number): Profilo {
  if (punteggio > 21) return "Deboli";
  if (punteggio >= 10) return "Incostanti";
  return "Sani";
}

export default function QuizConfiniForm() {
  const { utente, nome, email } = useUtente();
  const [risposte, setRisposte] = useState<Record<number, string>>({});
  const [invio, setInvio] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);
  const [risultato, setRisultato] = useState<Profilo | null>(null);

  async function invia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const punteggio = DOMANDE.reduce((s, _, i) => s + Number(risposte[i] ?? 0), 0);
    const profilo = calcolaProfilo(punteggio);
    if (f.get("sito_web")) return setRisultato(profilo);
    setInvio(true);
    setErrore(null);
    const dettaglio: Record<string, string> = {};
    DOMANDE.forEach((d, i) => (dettaglio[d] = OPZIONI.find((o) => o.valore === risposte[i])?.etichetta ?? ""));
    const { error } = await createClient()
      .from("leads")
      .insert({
        fonte: "quiz_confini",
        nome: String(f.get("nome")).trim(),
        email: String(f.get("email")).trim().toLowerCase(),
        risposte: dettaglio,
        punteggio,
        profilo: `Confini ${profilo}`,
        consenso_marketing: f.get("consenso") === "on",
        user_id: utente?.id ?? null,
      });
    setInvio(false);
    if (error) return setErrore("Qualcosa non ha funzionato. Riprova tra un attimo.");
    setRisultato(profilo);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (risultato) {
    const p = PROFILI[risultato];
    return (
      <div className="bg-card border border-border p-8 md:p-10 space-y-6">
        <div>
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">Il tuo profilo</span>
          <p className="heading-lg text-foreground mt-2">Confini {risultato}</p>
        </div>
        <p className="body-md text-muted-foreground">{p.testo}</p>
        <div className="space-y-2">
          <p className="font-body font-bold text-foreground">La tua sfida per questa settimana:</p>
          <p className="body-md text-muted-foreground">{p.sfida}</p>
        </div>
        <div className="space-y-2">
          <p className="font-body font-bold text-foreground">Usa questo script:</p>
          <p className="body-md text-foreground italic border-l-2 border-primary pl-4">{p.script}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button asChild size="lg">
            <a href={GUIDA} target="_blank" rel="noreferrer">
              Scarica la guida “SOS Confini Sani”
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/candidatura">Candidati al percorso</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={invia} className="relative space-y-8">
      <div className="space-y-3 body-md text-muted-foreground">
        <p>Scopri se i tuoi confini sono Deboli, Incostanti o Sani e ricevi consigli pratici.</p>
        <p>
          Rispondi a 10 domande (3 minuti). Alla fine scoprirai il tuo profilo e riceverai consigli pratici, la
          guida gratuita “SOS Confini Sani” e l’accesso a una call conoscitiva di 15 minuti. Nessuno ti giudica:
          qui impari a proteggere il tuo TEMPO, la tua ENERGIA e le tue RELAZIONI.
        </p>
      </div>
      <Trappola />
      <Campo etichetta="Nome e cognome" name="nome" required defaultValue={nome} key={"n" + nome} placeholder="Scrivi qui il tuo nome" />
      <Campo etichetta="Email" name="email" type="email" required defaultValue={email} key={"e" + email} placeholder="indirizzo@email.com" />
      {DOMANDE.map((d, i) => (
        <Scelta
          key={i}
          nome={`d${i}`}
          domanda={`${i + 1}. ${d}`}
          opzioni={OPZIONI}
          valore={risposte[i]}
          onChange={(v) => setRisposte((r) => ({ ...r, [i]: v }))}
        />
      ))}
      <label className="flex items-start gap-3 font-body text-sm text-muted-foreground">
        <input type="checkbox" name="consenso" className="mt-1 accent-[hsl(var(--primary))]" />
        <span>
          Acconsento a ricevere via email la guida e comunicazioni utili sui percorsi (puoi disiscriverti in
          qualsiasi momento).
        </span>
      </label>
      <NotaPrivacy />
      <Errore testo={errore} />
      <Button type="submit" size="lg" disabled={invio} className="w-full md:w-auto">
        {invio ? "Calcolo in corso..." : "Scopri il tuo profilo"}
      </Button>
    </form>
  );
}
