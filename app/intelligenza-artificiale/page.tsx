import type { Metadata } from "next";
import { PaginaLegale, Sezione } from "@/components/legale/PaginaLegale";
import { TITOLARE } from "@/lib/titolare";

export const metadata: Metadata = { title: "Uso dell'intelligenza artificiale | Scegli Te Stessa" };

export default function IntelligenzaArtificiale() {
  const t = TITOLARE;
  return (
    <PaginaLegale
      sopratitolo="Trasparenza"
      titolo="Come uso l'intelligenza artificiale"
      intro={
        <>
          <p>
            Credo che la fiducia nasca dalla trasparenza. Qui ti spiego se e come uso l&apos;intelligenza artificiale (IA) nel
            mio lavoro e in questo sito, nel rispetto del Regolamento europeo sull&apos;intelligenza artificiale (Reg. UE
            2024/1689, “AI Act”) e della legge italiana sull&apos;IA (Legge 23 settembre 2025, n. 132).
          </p>
          <p>
            In breve: <strong className="text-foreground">l&apos;IA mi aiuta a organizzare, ma il lavoro con te lo faccio io.</strong>
          </p>
        </>
      }
    >
      <Sezione n="1" titolo="Il sito non usa sistemi di IA con te">
        <ul>
          <li>Non ci sono chatbot: quando ricevi una risposta, l&apos;ho scritta io.</li>
          <li>
            Il quiz “Valuta i tuoi confini” non usa l&apos;IA: è un calcolo a punti fisso (da 0 a 30), uguale per tutte, che ti
            assegna uno di tre profili.
          </li>
          <li>Foto e video del sito sono reali: non sono stati generati né alterati con l&apos;IA.</li>
        </ul>
        <p>
          Se in futuro introducessi uno strumento di IA che interagisce con te, o immagini e video generati con l&apos;IA, te lo
          indicherei chiaramente, come richiesto dall&apos;articolo 50 dell&apos;AI Act.
        </p>
      </Sezione>

      <Sezione n="2" titolo="Come uso l'IA nel mio lavoro">
        <p>
          Uso <strong>Claude</strong>, un assistente di intelligenza artificiale sviluppato da Anthropic, come strumento di supporto
          per:
        </p>
        <ul>
          <li>riassumere e ordinare le candidature e i messaggi ricevuti, così da non perdere nessuna richiesta;</li>
          <li>aiutarmi a preparare contenuti (testi, idee, scalette) che poi rivedo e firmo personalmente;</li>
          <li>attività organizzative e tecniche legate al sito.</li>
        </ul>
      </Sezione>

      <Sezione n="3" titolo="Cosa l'IA non fa">
        <ul>
          <li>
            <strong>Non decide su di te.</strong> Leggo personalmente ogni candidatura e ogni storia; la valutazione e la
            risposta sono sempre mie. Non esistono decisioni automatiche (art. 22 GDPR).
          </li>
          <li>
            <strong>Non sostituisce il percorso.</strong> Sessioni, ascolto e accompagnamento sono svolti da me, di persona.
            L&apos;IA resta un supporto strumentale, con prevalenza del lavoro umano, come prevede l&apos;art. 13 della L. 132/2025.
          </li>
          <li><strong>Non ti profila</strong> e non è usata per pubblicità mirata.</li>
        </ul>
      </Sezione>

      <Sezione n="4" titolo="Come proteggo i tuoi dati quando uso l'IA">
        <ul>
          <li>Condivido con lo strumento solo quanto serve allo scopo, evitando i dati non necessari.</li>
          <li>Ho disattivato l&apos;uso delle mie conversazioni per l&apos;addestramento dei modelli.</li>
          <li>
            Anthropic tratta i dati come fornitore per mio conto; il trasferimento verso gli Stati Uniti avviene con le garanzie
            descritte nella <a href="/privacy">privacy policy</a>.
          </li>
        </ul>
        <p>
          Se preferisci che i tuoi messaggi <strong>non</strong> vengano elaborati con strumenti di IA, scrivimelo a{" "}
          <a href={`mailto:${t.emailPrivacy}`}>{t.emailPrivacy}</a>: li leggerò e gestirò solo manualmente.
        </p>
      </Sezione>

      <Sezione n="5" titolo="Domande">
        <p>
          Per qualsiasi dubbio sull&apos;uso dell&apos;IA scrivi a <a href={`mailto:${t.emailPrivacy}`}>{t.emailPrivacy}</a>.
        </p>
      </Sezione>
    </PaginaLegale>
  );
}
