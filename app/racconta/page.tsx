import type { Metadata } from "next";
import { PaginaModulo } from "@/components/forms/Pagina";
import StoriaForm from "@/components/forms/StoriaForm";

export const metadata: Metadata = { title: "Raccontami la tua storia | Scegli Te Stessa" };

export default function Pagina() {
  return (
    <PaginaModulo sopratitolo="Questo spazio è anche tuo" titolo="Raccontami la tua storia">
      <StoriaForm />
    </PaginaModulo>
  );
}
