import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Target, Heart, Sparkles } from "lucide-react";

const goals = [
  {
    icon: Heart,
    title: "Indipendenza emotiva",
    desc: "Smetti di dipendere dall'approvazione e impari a riconoscere il tuo valore dall'interno.",
    beforeAfter: [
      'Da "Ho bisogno che gli altri mi scelgano per sentirmi abbastanza"',
      'A "So chi sono e non ho più bisogno di rincorrere l\'approvazione"',
    ],
  },
  {
    icon: Target,
    title: "Confini chiari e sani",
    desc: "Sai dire no senza sensi di colpa e proteggere il tuo spazio nelle relazioni.",
    beforeAfter: [
      'Da "Dico sempre sì per paura di deludere"',
      'A "Riesco a mettere confini senza sentirmi egoista"',
    ],
  },
  {
    icon: Sparkles,
    title: "Direzione personale",
    desc: "Scegli con consapevolezza — non per paura — e crei la vita che senti davvero tua.",
    beforeAfter: [
      'Da "Mi sento persa e senza una direzione chiara"',
      'A "Sto costruendo una vita che sento finalmente mia"',
    ],
  },
];

const benefits = [
  "Smettere di dipendere emotivamente dagli altri",
  "Costruire un valore di te solido e autentico",
  "Mettere confini sani nelle relazioni",
  "Comunicare in modo chiaro e assertivo",
  "Riconnetterti con chi sei davvero",
];

const includes = [
  "Sessioni private settimanali (6 incontri)",
  "Supporto continuo via Telegram tra una sessione e l'altra",
  "Strumenti pratici, esercizi e materiali esclusivi",
  "Accesso a piattaforma con Materiali BONUS e strumenti utili alla tua Riscoperta",
  "Report Personalizzato alla fine del programma con una strategia pratica da seguire nei prossimi 30 giorni",
];

const ProgramSection = () => {
  return (
    <section id="program" className="section-padding bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Programma principale · 6 sessioni
          </span>
          <h2 className="heading-lg text-foreground">
            Percorso di Trasformazione 1:1
          </h2>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto mt-4">
            6 sessioni insieme per passare da bambola rotta a Barbie intera. Tre risultati concreti che ti porti a casa:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {goals.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-card border border-border p-6 space-y-3"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-secondary rounded-full">
                <g.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="heading-md text-foreground">{g.title}</h3>
              <p className="body-md text-muted-foreground">{g.desc}</p>
              <div className="pt-2 space-y-1">
                <p className="body-sm text-primary italic">{g.beforeAfter[0]}</p>
                <p className="body-sm text-primary italic">{g.beforeAfter[1]}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-card border border-border p-8 md:p-12 space-y-8"
        >
          <p className="body-lg text-foreground">
            Cosa imparerai a fare:
          </p>

          <div className="space-y-3">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <p className="body-md text-foreground">{b}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8">
            <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Cosa include
            </p>
            <div className="space-y-2">
              {includes.map((inc, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <p className="body-md text-muted-foreground">{inc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <Button variant="hero" size="lg" className="px-12 py-6" asChild>
              <a href="https://tally.so/r/LZk0Al" target="_blank" rel="noreferrer">
                VOGLIO INIZIARE QUESTO PERCORSO
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramSection;
