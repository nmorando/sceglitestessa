import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center space-y-4">
        <p className="heading-lg text-primary">Pagina non trovata</p>
        <p className="body-md text-muted-foreground">La pagina che cerchi non esiste o è stata spostata.</p>
        <Link href="/" className="font-body text-sm tracking-widest uppercase text-primary underline">
          Torna alla home
        </Link>
      </div>
    </main>
  );
}
