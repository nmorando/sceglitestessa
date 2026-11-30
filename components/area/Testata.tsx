import Link from "next/link";

export function Testata({ email, admin, attiva }: { email?: string | null; admin?: boolean; attiva?: "area" | "admin" }) {
  const voce = (on: boolean) =>
    `font-body text-xs tracking-widest uppercase ${on ? "text-primary" : "text-muted-foreground hover:text-primary"}`;
  return (
    <header className="border-b border-border/40 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="font-heading text-2xl font-semibold text-primary tracking-wide">
          Scegli Te Stessa
        </Link>
        <nav className="flex flex-wrap items-center gap-5">
          <Link href="/area-personale" className={voce(attiva === "area")}>
            Area personale
          </Link>
          {admin && (
            <Link href="/admin" className={voce(attiva === "admin")}>
              Pannello admin
            </Link>
          )}
          {email && <span className="font-body text-xs text-muted-foreground hidden md:inline">{email}</span>}
          <form action="/auth/esci" method="post">
            <button className="font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-primary">
              Esci
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}

export function Badge({ children, tono = "neutro" }: { children: React.ReactNode; tono?: string }) {
  const toni: Record<string, string> = {
    nuovo: "bg-primary text-primary-foreground",
    contattata: "bg-accent text-accent-foreground",
    in_valutazione: "bg-secondary text-secondary-foreground",
    cliente: "bg-emerald-100 text-emerald-900",
    archiviata: "bg-muted text-muted-foreground",
    neutro: "bg-muted text-foreground",
  };
  return (
    <span className={`inline-block px-2.5 py-1 font-body text-[11px] font-semibold tracking-wide uppercase ${toni[tono] ?? toni.neutro}`}>
      {children}
    </span>
  );
}
