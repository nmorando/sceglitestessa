import type { Metadata } from "next";
import { PaginaModulo } from "@/components/forms/Pagina";
import QuizConfiniForm from "@/components/forms/QuizConfiniForm";

export const metadata: Metadata = { title: "Valuta i tuoi confini in 3 minuti | Scegli Te Stessa" };

export default function Pagina() {
  return (
    <PaginaModulo sopratitolo="Quiz gratuito" titolo="Valuta i tuoi confini in 3 minuti">
      <QuizConfiniForm />
    </PaginaModulo>
  );
}
