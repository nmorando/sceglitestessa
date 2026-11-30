import Link from "next/link";
import { TITOLARE } from "@/lib/titolare";

export function PaginaLegale({
  sopratitolo,
  titolo,
  intro,
  children,
}: {
  sopratitolo: string;
  titolo: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/40">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="font-heading text-2xl font-semibold text-primary tracking-wide">
            Scegli Te Stessa
          </Link>
          <Link href="/" className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-primary">
            ← Torna al sito
          </Link>
        </div>
      </header>
      <article className="max-w-3xl mx-auto px-6 py-14 md:py-20">
        <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">{sopratitolo}</span>
        <h1 className="heading-lg text-foreground mt-3">{titolo}</h1>
        <p className="font-body text-sm text-muted-foreground mt-3">Ultimo aggiornamento: {TITOLARE.aggiornamento}</p>
        <div className="body-md text-muted-foreground mt-8 space-y-4">{intro}</div>
        <div className="mt-12 space-y-12">{children}</div>
        <nav className="mt-16 pt-8 border-t border-border flex flex-wrap gap-x-6 gap-y-2 font-body text-sm">
          <Link href="/privacy" className="text-primary underline">Privacy policy</Link>
          <Link href="/cookie" className="text-primary underline">Cookie policy</Link>
          <Link href="/intelligenza-artificiale" className="text-primary underline">Uso dell&apos;intelligenza artificiale</Link>
        </nav>
      </article>
    </main>
  );
}

export function Sezione({ n, titolo, children }: { n: string; titolo: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-2xl md:text-3xl text-foreground">
        <span className="text-primary">{n}.</span> {titolo}
      </h2>
      <div className="font-body text-[15px] leading-relaxed text-muted-foreground space-y-3 [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

export function Tabella({ intestazione, righe }: { intestazione: string[]; righe: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {intestazione.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-foreground text-xs uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {righe.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 align-top">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
