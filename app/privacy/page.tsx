import type { Metadata } from "next";
import { PaginaLegale, Sezione, Tabella } from "@/components/legale/PaginaLegale";
import { TITOLARE } from "@/lib/titolare";

export const metadata: Metadata = { title: "Privacy policy | Scegli Te Stessa" };

export default function Privacy() {
  const t = TITOLARE;
  return (
    <PaginaLegale
      sopratitolo="Informativa"
      titolo="Privacy policy"
      intro={
        <>
          <p>
            Qui trovi, in modo chiaro, quali dati raccolgo quando visiti {t.sito.replace("https://", "")}, compili un
            modulo o accedi con Google, perché li raccolgo, a chi li affido e quali diritti hai. È l&apos;informativa
            prevista dagli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR).
          </p>
          <p>
            In breve: uso i tuoi dati solo per leggerti, risponderti e, se lo chiedi, accompagnarti nel percorso. Non li
            vendo, non li cedo per pubblicità e non prendo decisioni automatiche su di te.
          </p>
        </>
      }
    >
      <Sezione n="1" titolo="Chi è il titolare del trattamento">
        <p>
          <strong>{t.nome}</strong> ({t.attivita}), {t.indirizzo}, P.IVA {t.partitaIva}.
          <br />
          Per qualsiasi richiesta sulla privacy scrivi a <a href={`mailto:${t.emailPrivacy}`}>{t.emailPrivacy}</a>.
        </p>
        <p>Non è stato nominato un Responsabile della protezione dei dati (DPO), perché non obbligatorio per questa attività.</p>
      </Sezione>

      <Sezione n="2" titolo="Quali dati raccolgo">
        <ul>
          <li>
            <strong>Candidatura al percorso:</strong> nome e cognome, email, telefono, età e le risposte alle domande
            (dove ti senti persa, cosa ti blocca, cosa vuoi cambiare, perché ora).
          </li>
          <li>
            <strong>Quiz “Valuta i tuoi confini”:</strong> nome, email, le risposte alle 10 domande, il punteggio e il
            profilo risultante; il tuo eventuale consenso a ricevere email.
          </li>
          <li>
            <strong>“Raccontami la tua storia”:</strong> la firma che scegli (anche un nome di fantasia), il tuo racconto e,
            solo se vuoi, la tua email.
          </li>
          <li>
            <strong>Accesso con Google:</strong> nome, indirizzo email e foto del profilo che Google ci trasmette. Non
            riceviamo mai la tua password Google.
          </li>
          <li>
            <strong>Dati tecnici:</strong> indirizzo IP e informazioni sul browser, registrati automaticamente dai server per
            sicurezza e funzionamento, e il cookie tecnico di accesso (vedi la <a href="/cookie">cookie policy</a>).
          </li>
        </ul>
        <p>
          <strong>Dati particolari.</strong> Nei tuoi racconti potresti scegliere di parlarmi della tua salute, anche emotiva,
          o della tua vita privata. Questi dati sono “categorie particolari” (art. 9 GDPR): li tratto solo con il tuo{" "}
          <strong>consenso esplicito</strong>, che dai spuntando la casella nel modulo, e solo per leggerti e risponderti.
        </p>
      </Sezione>

      <Sezione n="3" titolo="Perché li uso e su quale base">
        <Tabella
          intestazione={["Finalità", "Base giuridica"]}
          righe={[
            ["Leggere la tua candidatura, ricontattarti e valutare insieme se il percorso fa per te", "Misure precontrattuali richieste da te (art. 6.1.b) e consenso esplicito per i dati particolari (art. 9.2.a)"],
            ["Mostrarti il risultato del quiz e la guida gratuita", "Tua richiesta (art. 6.1.b)"],
            ["Inviarti email con la guida e comunicazioni sui percorsi", "Consenso (art. 6.1.a), revocabile in ogni momento"],
            ["Leggere la tua storia e, se lasci l'email, risponderti", "Consenso esplicito (art. 6.1.a e 9.2.a)"],
            ["Farti accedere con Google e mostrarti la tua area personale", "Esecuzione del servizio che richiedi (art. 6.1.b)"],
            ["Gestire i contatti in un archivio ordinato (CRM)", "Legittimo interesse a organizzare le richieste ricevute (art. 6.1.f)"],
            ["Proteggere il sito da spam e abusi", "Legittimo interesse alla sicurezza (art. 6.1.f)"],
            ["Adempimenti fiscali e contabili se diventi cliente", "Obbligo di legge (art. 6.1.c)"],
          ]}
        />
        <p>
          Fornire i dati dei moduli è facoltativo, ma senza quelli contrassegnati come obbligatori non posso leggere la tua
          richiesta né risponderti.
        </p>
      </Sezione>

      <Sezione n="4" titolo="Decisioni e intelligenza artificiale">
        <p>
          <strong>Non prendo decisioni basate unicamente su trattamenti automatizzati</strong> (art. 22 GDPR). Il profilo del
          quiz è un semplice calcolo a punti, uguale per tutte, che ti viene mostrato a titolo informativo. Ogni candidatura
          la leggo e la valuto personalmente.
        </p>
        <p>
          Posso farmi aiutare da strumenti di intelligenza artificiale (Claude, di Anthropic) per riassumere e organizzare le
          richieste ricevute. Trovi tutti i dettagli nella pagina{" "}
          <a href="/intelligenza-artificiale">Uso dell&apos;intelligenza artificiale</a>.
        </p>
      </Sezione>

      <Sezione n="5" titolo="A chi affido i dati">
        <p>
          I dati li vedo solo io. Per far funzionare il sito mi affido a questi fornitori, che agiscono come{" "}
          <strong>responsabili del trattamento</strong> (art. 28 GDPR) e trattano i dati solo secondo le mie istruzioni:
        </p>
        <Tabella
          intestazione={["Fornitore", "Cosa fa", "Dove"]}
          righe={[
            ["Supabase Inc.", "Database dove sono custoditi i moduli e gli account", "Server nell'Unione europea (Irlanda)"],
            ["Vercel Inc.", "Hosting del sito", "Server in Irlanda; società statunitense"],
            ["Google (Google Ireland Ltd / Google LLC)", "Accesso con Google; video YouTube solo se lo avvii tu", "UE e Stati Uniti"],
            ["Anthropic (Claude)", "Supporto nell'analisi e nell'organizzazione delle richieste", "Stati Uniti"],
            ["Resend Inc. (quando attivo)", "Invio delle email", "UE / Stati Uniti"],
          ]}
        />
        <p>
          Quando un fornitore tratta dati fuori dall&apos;Unione europea, il trasferimento avviene sulla base della decisione di
          adeguatezza UE-USA (EU-U.S. Data Privacy Framework), per le società certificate, oppure delle Clausole contrattuali
          standard approvate dalla Commissione europea (art. 45 e 46 GDPR).
        </p>
        <p>
          Se mi scrivi su WhatsApp, Telegram o Instagram tramite i link del sito, quelle piattaforme trattano i tuoi dati come
          titolari autonomi, secondo le loro informative.
        </p>
        <p>Non vendo né cedo i tuoi dati a terzi per finalità di marketing.</p>
      </Sezione>

      <Sezione n="6" titolo="Per quanto tempo li conservo">
        <ul>
          <li><strong>Richieste e candidature:</strong> 24 mesi dall&apos;ultimo contatto, poi le cancello.</li>
          <li><strong>Consenso alle email:</strong> fino a quando lo revochi o ti disiscrivi.</li>
          <li><strong>Account (accesso con Google):</strong> fino a quando chiedi di cancellarlo.</li>
          <li><strong>Se diventi cliente:</strong> i documenti fiscali per 10 anni, come richiesto dalla legge.</li>
          <li><strong>Dati tecnici dei server:</strong> per il tempo strettamente necessario alla sicurezza.</li>
        </ul>
      </Sezione>

      <Sezione n="7" titolo="I tuoi diritti">
        <p>In ogni momento puoi chiedermi di:</p>
        <ul>
          <li>sapere quali dati ho su di te e averne una copia (accesso, art. 15);</li>
          <li>correggerli (rettifica, art. 16) o cancellarli (oblio, art. 17);</li>
          <li>limitarne o oppormi al loro uso (art. 18 e 21);</li>
          <li>riceverli in un formato leggibile per portarli altrove (portabilità, art. 20);</li>
          <li>revocare il consenso dato, senza che questo tolga valore a quanto fatto prima (art. 7).</li>
        </ul>
        <p>
          Basta scrivere a <a href={`mailto:${t.emailPrivacy}`}>{t.emailPrivacy}</a>: ti rispondo entro 30 giorni. Se ritieni che i
          tuoi dati siano trattati in modo scorretto puoi presentare reclamo al{" "}
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">Garante per la protezione dei dati personali</a>.
        </p>
      </Sezione>

      <Sezione n="8" titolo="Età minima">
        <p>
          I percorsi e i moduli sono pensati per persone maggiorenni. Se hai meno di 18 anni, ti chiedo di non inviare i tuoi
          dati.
        </p>
      </Sezione>

      <Sezione n="9" titolo="Sicurezza">
        <p>
          Il sito usa una connessione cifrata (HTTPS). I dati sono protetti da regole di accesso che permettono a ogni persona di
          vedere solo i propri e a me sola di vedere l&apos;archivio completo. Nessuna chiave segreta è presente nel sito.
        </p>
      </Sezione>

      <Sezione n="10" titolo="Modifiche">
        <p>
          Potrei aggiornare questa informativa, ad esempio se aggiungo un servizio. La data in alto indica l&apos;ultima modifica;
          per i cambiamenti importanti te lo segnalerò in modo visibile.
        </p>
      </Sezione>
    </PaginaLegale>
  );
}
