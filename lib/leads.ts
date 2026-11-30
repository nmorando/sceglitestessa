export const FONTI: Record<string, string> = {
  candidatura: "Candidatura al percorso",
  quiz_confini: "Quiz confini",
  storia: "Raccontami la tua storia",
  registrazione_google: "Registrazione con Google",
};

export const STATI: Record<string, string> = {
  nuovo: "Nuovo",
  contattata: "Contattata",
  in_valutazione: "In valutazione",
  cliente: "Cliente",
  archiviata: "Archiviata",
};

export type Lead = {
  id: string;
  created_at: string;
  updated_at: string;
  fonte: string;
  nome: string | null;
  email: string | null;
  telefono: string | null;
  eta: number | null;
  risposte: Record<string, string | number>;
  punteggio: number | null;
  profilo: string | null;
  consenso_marketing: boolean;
  user_id: string | null;
  stato: string;
  note: string | null;
};

export function formattaData(iso: string) {
  return new Date(iso).toLocaleString("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Rome",
  });
}
