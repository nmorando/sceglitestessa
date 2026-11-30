# Scegli Te Stessa — alicepanero.com

Sito in **Next.js** con CRM dei lead su **Supabase** e login con **Google**.

## Pagine
- `/` homepage
- `/candidatura`, `/quiz-confini`, `/racconta` — moduli (salvano i lead su Supabase)
- `/login` — accesso con Google
- `/area-personale` — area dell'utente (le sue richieste, risultato quiz)
- `/admin` — CRM: elenco lead, filtri, ricerca, scheda lead con stato e note, esportazione CSV
  (accesso solo alle email nella tabella `admins`)

## Sviluppo
```bash
npm install
npm run dev
```
Servono in `.env.local` (valori pubblici):
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

Sicurezza: nessuna chiave segreta nel sito; i permessi sono gestiti dalle regole RLS di Supabase.
