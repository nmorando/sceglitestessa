import type { Metadata } from "next";
import { PaginaModulo } from "@/components/forms/Pagina";
import CandidaturaForm from "@/components/forms/CandidaturaForm";

export const metadata: Metadata = { title: "Candidati al percorso | Scegli Te Stessa" };

export default function Pagina() {
  return (
    <PaginaModulo sopratitolo="Scegli te stessa" titolo="Candidati al percorso">
      <CandidaturaForm />
    </PaginaModulo>
  );
}
