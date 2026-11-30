"use client";

import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Questo è il solito percorso di crescita personale?",
    answer:
      `No. Non credo nella motivazione vuota o nelle frasi fatte da ripetersi allo specchio. Il mio approccio unisce consapevolezza, identità e cambiamento concreto. L'obiettivo non è diventare "una versione migliore" di te stessa, ma smettere di vivere per approvazione e tornare a costruire una vita più coerente con chi sei davvero.`,
  },
  {
    question: "È un percorso di terapia?",
    answer:
      "No. Non sono una psicologa né una terapeuta. I miei percorsi non sostituiscono un supporto psicologico o clinico, ma si concentrano sul presente, sulla consapevolezza personale e sul cambiamento pratico nella vita quotidiana.",
  },
  {
    question: "A chi è adatto questo percorso?",
    answer:
      "A donne che si sentono: perse, bloccate, disconnesse da sé stesse, dipendenti dal giudizio o dall'approvazione degli altri, stanche di mettere sempre tutti davanti a sé. È un percorso per chi vuole iniziare finalmente a scegliersi davvero.",
  },
  {
    question: "Devo essere 'pronta' per iniziare?",
    answer:
      'No. Non devi avere tutto chiaro, essere perfetta o sentirti già forte. Devi solo essere onesta con te stessa e sentire che non vuoi più continuare a sopravvivere nello stesso modo.',
  },
  {
    question: "Il percorso è pratico o solo emotivo?",
    answer:
      "Molto pratico. Lavoriamo su: schemi, confini, identità, sicurezza interna, abitudini, comunicazione, relazioni, modo in cui ti percepisci e ti scegli ogni giorno. La consapevolezza senza azione non cambia la vita.",
  },
  {
    question: "Quanto dura il percorso 1:1 e come funziona una sessione?",
    answer:
      "Il percorso principale dura 8 settimane. Ogni settimana hai una sessione 1:1 con me, in videocall, della durata di 60 minuti. Tra una sessione e l'altra ricevi materiali, esercizi pratici e supporto via messaggio per non restare sola nei momenti di svolta. Ogni percorso viene vissuto in modo personale e diverso, perché ogni donna parte da una storia e da bisogni differenti.",
  },
  {
    question: "In quante settimane vedo i primi cambiamenti?",
    answer:
      "Dipende da dove parti e da quanto riesci a metterti in gioco — te lo dico con onestà. Molte donne riferiscono un primo spostamento già nelle prime 2-3 settimane: piccole scelte diverse, una voce interiore meno sabotante, una maggiore chiarezza su cosa non funziona davvero. Il cambiamento profondo si costruisce nelle 8 settimane, non in una sessione. Ma non aspetterai la fine per sentire qualcosa muoversi.",
  },
  {
    question: `E se ho paura di non farcela o di "fallire"?`,
    answer:
      `Probabilmente è uno dei motivi per cui sei qui — e non sei l'unica. Non esiste "fallire" in questo percorso: se una direzione non funziona, la aggiustiamo insieme. Se durante la call conoscitiva capisco che il mio approccio non è quello giusto per te in questo momento, te lo dico chiaramente — e se posso, ti indico un'alternativa più adatta.`,
  },
  {
    question: "E se ho paura del giudizio?",
    answer:
      `Quello che condividi durante le sessioni resta tra noi, punto. Lavoro in totale riservatezza: nessun contenuto delle nostre sessioni viene condiviso, citato o utilizzato senza il tuo esplicito consenso. E no, non sei strana, esagerata o "troppo" — l'ho sentito dire da quasi tutte le donne con cui ho lavorato.`,
  },
  {
    question: "Quanto costa e come vengono comunicati i prezzi?",
    answer:
      "Il costo del percorso viene condiviso durante la call conoscitiva gratuita, dopo aver capito la tua situazione e cosa ti serve davvero. Non esiste un prezzo unico perché non esiste un percorso identico per tutte. Quello che posso dirti: investo il mio tempo solo con donne che sento pronte a investire in sé stesse — e sono onesta quando non siamo allineate.",
  },
  {
    question: "Quanti posti hai disponibili?",
    answer:
      "Lavoro con un numero limitato di donne al mese per garantire presenza e attenzione piena a ciascuna. Se stai valutando, non aspettare troppo — non per urgenza forzata, ma perché il momento in cui senti il richiamo è spesso quello giusto.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-primary">
            Hai dubbi? Ecco le risposte
          </p>
          <h2 className="heading-lg text-foreground">FAQ</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="border-y border-border/70"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border/60">
                <AccordionTrigger className="py-6 text-left font-heading text-2xl font-light leading-snug text-foreground hover:no-underline md:text-[1.85rem]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-3xl pb-7 font-body text-base leading-relaxed text-muted-foreground md:text-lg">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
