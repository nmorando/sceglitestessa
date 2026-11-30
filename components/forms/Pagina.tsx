import Link from "next/link";

export function PaginaModulo({
  sopratitolo,
  titolo,
  children,
}: {
  sopratitolo: string;
  titolo: string;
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
      <div className="max-w-2xl mx-auto px-6 py-14 md:py-20">
        <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">{sopratitolo}</span>
        <h1 className="heading-lg text-foreground mt-3 mb-8">{titolo}</h1>
        {children}
      </div>
    </main>
  );
}
