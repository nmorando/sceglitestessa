"use client";

import { cn } from "@/lib/utils";

const base =
  "w-full bg-card border border-border px-4 py-3 font-body text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary transition-colors";

export function Etichetta({ children, obbligatoria }: { children: React.ReactNode; obbligatoria?: boolean }) {
  return (
    <span className="block font-body text-sm font-semibold text-foreground mb-2">
      {children}
      {obbligatoria && <span className="text-primary"> *</span>}
    </span>
  );
}

export function Campo(
  props: React.InputHTMLAttributes<HTMLInputElement> & { etichetta: string },
) {
  const { etichetta, className, ...rest } = props;
  return (
    <label className="block">
      <Etichetta obbligatoria={rest.required}>{etichetta}</Etichetta>
      <input {...rest} className={cn(base, className)} />
    </label>
  );
}

export function Testo(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { etichetta: string },
) {
  const { etichetta, className, ...rest } = props;
  return (
    <label className="block">
      <Etichetta obbligatoria={rest.required}>{etichetta}</Etichetta>
      <textarea rows={4} {...rest} className={cn(base, "resize-y", className)} />
    </label>
  );
}

export function Scelta({
  nome,
  domanda,
  opzioni,
  valore,
  onChange,
  obbligatoria = true,
}: {
  nome: string;
  domanda: string;
  opzioni: { valore: string; etichetta: string }[];
  valore?: string;
  onChange: (v: string) => void;
  obbligatoria?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-3">
        <Etichetta obbligatoria={obbligatoria}>{domanda}</Etichetta>
      </legend>
      <div className="grid gap-2">
        {opzioni.map((o) => (
          <label
            key={o.valore}
            className={cn(
              "flex items-center gap-3 border px-4 py-3 cursor-pointer font-body text-sm transition-colors",
              valore === o.valore ? "border-primary bg-secondary/40" : "border-border bg-card hover:border-primary/50",
            )}
          >
            <input
              type="radio"
              name={nome}
              value={o.valore}
              checked={valore === o.valore}
              onChange={() => onChange(o.valore)}
              required={obbligatoria}
              className="accent-[hsl(var(--primary))]"
            />
            {o.etichetta}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Campo nascosto anti-spam: le persone non lo vedono, i bot lo compilano. */
export function Trappola() {
  return (
    <input
      type="text"
      name="sito_web"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute left-[-9999px] h-0 w-0 opacity-0"
    />
  );
}

export function Errore({ testo }: { testo: string | null }) {
  if (!testo) return null;
  return <p className="font-body text-sm text-destructive">{testo}</p>;
}

export function NotaPrivacy() {
  return (
    <p className="font-body text-xs text-muted-foreground">
      I tuoi dati vengono trattati come descritto nella{" "}
      <a href="/privacy" target="_blank" className="underline hover:text-primary">
        privacy policy
      </a>
      . Leggo personalmente ogni messaggio; posso farmi aiutare da strumenti di intelligenza artificiale per
      organizzarli, ma ogni decisione la prendo io (
      <a href="/intelligenza-artificiale" target="_blank" className="underline hover:text-primary">
        dettagli
      </a>
      ).
    </p>
  );
}

/** Consenso esplicito: le risposte possono riguardare salute e vita privata (art. 9 GDPR). */
export function ConsensoDatiPersonali() {
  return (
    <label className="flex items-start gap-3 font-body text-sm text-muted-foreground">
      <input type="checkbox" name="consenso_dati" required className="mt-1 accent-[hsl(var(--primary))]" />
      <span>
        Ho letto la{" "}
        <a href="/privacy" target="_blank" className="underline hover:text-primary">
          privacy policy
        </a>{" "}
        e acconsento al trattamento di quello che racconto, anche se riguarda la mia salute o la mia vita
        privata, al solo scopo di essere letta e ricontattata.<span className="text-primary"> *</span>
      </span>
    </label>
  );
}
