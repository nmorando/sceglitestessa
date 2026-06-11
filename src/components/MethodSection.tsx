import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Eye, Sparkles } from "lucide-react";

const transcript = [
  "Sei stanca di sentirti non abbastanza. Di sentirti sempre un passo indietro rispetto alla donna che potresti essere.",
  "La verità è che probabilmente hai passato gran parte della tua vita a fare una cosa che conosco molto bene: cercare te stessa negli occhi degli altri. Cercare di andare bene, di non deludere, di accontentare tutti tranne te stessa.",
  "E così, poco a poco, hai iniziato ad adattarti. A trattenerti. A dire sì quando volevi dire no. Hai iniziato a vivere in funzione di ciò che gli altri si aspettavano da te. E nel frattempo ti sei persa.",
  "Forse fai fatica a dire quello che pensi. Cerchi conferme continue all'esterno, nelle relazioni. Hai paura di deludere, di perdere gli altri. E alla fine ti metti sempre all'ultimo posto.",
  "Questo ti porta a sentirti bloccata, disconnessa, senza una direzione che hai scelto davvero. Conosci quel vuoto difficile da spiegare. Quel continuo rimandare. Quel sentirti emotivamente ferma anche quando sai che avresti molto da dare.",
  "Il problema non è che non hai potenziale. È che per troppo tempo hai vissuto scollegata da te stessa.",
  "Ed è proprio da quel momento della mia vita, quando anch'io mi sono sentita così, che è nato questo spazio. Non per insegnarti a diventare perfetta. Ma per farti sentire intera.",
  "Una donna che finalmente basta a se stessa. Capace di mettere confini senza sentirsi in colpa. Capace di farsi rispettare perché lei stessa si rispetta. Capace di riconoscere il proprio valore senza rincorrere l'approvazione degli altri.",
  "Quando inizi davvero a scegliere te stessa, cambia la tua realtà. Cambia il modo in cui vieni percepita. Perché cambi tu.",
  "Smetti di sopravvivere. E inizi finalmente a vivere in modo autentico.",
  "Se senti che è arrivato il momento di ritrovarti davvero, questo spazio è anche tuo.",
];

const highlights = [
  {
    number: "01",
    text: "Ti sei persa cercando di andare bene per tutti — hai vissuto in funzione delle aspettative degli altri, mettendoti sempre all'ultimo posto.",
  },
  {
    number: "02",
    text: "Il problema non è la mancanza di potenziale — è che per troppo tempo hai vissuto scollegata da te stessa.",
  },
  {
    number: "03",
    text: "Questo spazio esiste per farti sentire intera — non perfetta, ma autentica, libera e finalmente abbastanza a te stessa.",
  },
];

const steps = [
  {
    icon: Eye,
    step: "Passo 1",
    title: "Esplorazione",
    description:
      "Riconosci le tue catene invisibili, le convinzioni che stanno bloccando il tuo potere personale e gli schemi che guidano la tua vita senza che tu te ne renda conto.",
  },
  {
    icon: Sparkles,
    step: "Passo 2",
    title: "Trasformazione",
    description:
      "Rompi i blocchi emotivi e i pattern limitanti che si ripetono nella tua vita, per costruire nuove prospettive più allineate alla donna che vuoi diventare.",
  },
  {
    icon: ArrowRight,
    step: "Passo 3",
    title: "Azione",
    description:
      "Scegliti senza più sentirti in colpa. Metti te stessa al primo posto attraverso nuove abitudini, confini e comportamenti coerenti con la nuova te.",
  },
];

const MethodSection = () => {
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  return (
    <section className="bg-background">
      <div className="section-padding pb-12">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-10 space-y-8"
          >
            <p className="text-center font-body text-sm uppercase tracking-[0.45em] text-primary md:text-[0.95rem]">
              In questo video
            </p>

            <div className="space-y-6 border-b border-border/70 pb-7">
              {highlights.map((highlight) => (
                <div key={highlight.number} className="grid grid-cols-[44px_1fr] gap-4 md:grid-cols-[56px_1fr] md:gap-6">
                  <span className="font-heading text-lg leading-none text-primary md:text-[1.6rem]">
                    {highlight.number}
                  </span>
                  <p className="font-body text-base leading-relaxed text-foreground md:text-[1.2rem] md:leading-[1.6]">
                    {highlight.text}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsTranscriptOpen((open) => !open)}
              className="flex w-full items-center justify-between pb-1 text-left transition-colors hover:text-primary"
            >
              <span className="font-body text-xs uppercase tracking-[0.35em] text-foreground">
                Leggi la trascrizione completa
              </span>
              <ChevronDown
                className={`h-5 w-5 text-primary transition-transform duration-200 ${
                  isTranscriptOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isTranscriptOpen ? (
              <div className="space-y-6 font-body text-lg leading-relaxed text-foreground/85 md:text-[1.35rem] md:leading-[1.9]">
                {transcript.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>

      <div className="section-padding bg-secondary/65">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14"
          >
            <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-primary">
              Leggi la trascrizione completa
            </p>
            <h2 className="heading-lg max-w-3xl text-foreground">
              Ecco cosa rende diverso il mio Metodo
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-card shadow-sm">
                    <step.icon className="h-8 w-8 text-primary" strokeWidth={1.6} />
                  </div>
                  <span className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    {step.step}
                  </span>
                </div>

                <h3 className="font-heading text-4xl font-light leading-none text-foreground md:text-[3rem]">
                  {step.title}
                </h3>
                <p className="body-md max-w-sm text-foreground/80">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
