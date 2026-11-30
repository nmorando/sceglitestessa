import type { Metadata } from "next";
import { PaginaLegale, Sezione, Tabella } from "@/components/legale/PaginaLegale";
import { TITOLARE } from "@/lib/titolare";

export const metadata: Metadata = { title: "Cookie policy | Scegli Te Stessa" };

export default function Cookie() {
  const t = TITOLARE;
  return (
    <PaginaLegale
      sopratitolo="Informativa"
      titolo="Cookie policy"
      intro={
        <>
          <p>
            I cookie sono piccoli file che un sito salva nel tuo browser. Questo sito ne usa pochissimi e{" "}
            <strong className="text-foreground">solo tecnici</strong>: niente pubblicità, niente profilazione, niente
            statistiche di terze parti. Per questo non trovi il banner dei cookie.
          </p>
          <p>
            È l&apos;informativa prevista dall&apos;art. 122 del Codice privacy (D.Lgs. 196/2003) e dalle Linee guida del Garante
            sui cookie del 10 giugno 2021.
          </p>
        </>
      }
    >
      <Sezione n="1" titolo="Cookie tecnici che usiamo">
        <p>Servono solo a far funzionare l&apos;accesso alla tua area personale e non richiedono il consenso.</p>
        <Tabella
          intestazione={["Nome", "A cosa serve", "Durata"]}
          righe={[
            [
              <code key="c">sb-…-auth-token</code>,
              "Ti mantiene collegata dopo l'accesso con Google. Viene creato solo se fai il login.",
              "Fino a quando esci, al massimo 400 giorni",
            ],
            [
              <code key="v">sb-…-auth-token-code-verifier</code>,
              "Protegge il passaggio di accesso con Google da manomissioni.",
              "Pochi minuti, durante il login",
            ],
          ]}
        />
      </Sezione>

      <Sezione n="2" titolo="Cosa non usiamo">
        <ul>
          <li>Nessun cookie di profilazione o pubblicitario.</li>
          <li>Nessun sistema di statistiche (come Google Analytics) né pixel di social network.</li>
          <li>
            I caratteri tipografici sono ospitati direttamente sul nostro sito: visitandolo non contatti i server di Google
            Fonts.
          </li>
        </ul>
      </Sezione>

      <Sezione n="3" titolo="Il video di YouTube">
        <p>
          Il video di presentazione è di YouTube (Google). <strong>Non viene caricato finché non clicchi “Guarda il video”</strong>.
          Solo da quel momento YouTube, in modalità a privacy avanzata (youtube-nocookie.com), può salvare cookie o dati simili
          nel tuo browser, come titolare autonomo, secondo la{" "}
          <a href="https://policies.google.com/privacy?hl=it" target="_blank" rel="noreferrer">privacy policy di Google</a>.
          Cliccando sul video accetti di caricarlo.
        </p>
      </Sezione>

      <Sezione n="4" titolo="Link ad altri siti">
        <p>
          I link a Instagram, WhatsApp, Telegram o Canva ti portano su siti esterni, che usano i propri cookie secondo le loro
          informative. Finché non clicchi, nessun dato viene inviato a loro.
        </p>
      </Sezione>

      <Sezione n="5" titolo="Come gestire i cookie">
        <p>
          Puoi cancellare o bloccare i cookie dalle impostazioni del tuo browser (Chrome, Safari, Firefox, Edge). Se blocchi i
          cookie tecnici, l&apos;accesso con Google e l&apos;area personale non funzioneranno; il resto del sito sì.
        </p>
        <p>
          Per domande scrivi a <a href={`mailto:${t.emailPrivacy}`}>{t.emailPrivacy}</a>. Trovi tutto sul trattamento dei dati
          nella <a href="/privacy">privacy policy</a>.
        </p>
      </Sezione>
    </PaginaLegale>
  );
}
