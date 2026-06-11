import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PlayCircle, BookOpen, Headphones, Gift, FileText } from "lucide-react";

const features = [
  { icon: PlayCircle, label: "Video lezioni guidate" },
  { icon: BookOpen, label: "Esercizi pratici per lavorare su di te concretamente" },
  { icon: Headphones, label: "Contenuti podcast da ascoltare nei momenti in cui ti senti persa o sovraccarica" },
  { icon: Gift, label: "Materiali BONUS e strumenti utili alla tua Riscoperta" },
  { icon: FileText, label: "Report Personalizzato alla fine del programma con una strategia pratica da seguire nei prossimi 30 giorni" },
];

const CourseSection = () => {
  return (
    <section id="course" className="section-padding bg-accent/20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6 mb-12"
        >
          <span className="font-body text-xs tracking-widest uppercase text-accent-foreground">
            Inizia da qui
          </span>
          <h2 className="heading-lg text-foreground">
            Il <span className="italic">Programma</span> per cominciare
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Il primo passo per iniziare a riconoscerti, migliorare la tua comunicazione, stabilire confini nelle relazioni. Un percorso guidato e concreto per costruire una versione di te più sicura, magnetica e autentica.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12 text-left max-w-3xl mx-auto"
        >
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-3 bg-card/60 p-5 border border-border/60">
              <f.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
              <span className="body-md text-foreground">{f.label}</span>
            </div>
          ))}
        </motion.div>

        <Button variant="sage" size="lg" className="px-12 py-6" asChild>
          <a href="https://tally.so/r/LZk0Al" target="_blank" rel="noreferrer">
            VOGLIO INIZIARE QUESTO PERCORSO
          </a>
        </Button>
      </div>
    </section>
  );
};

export default CourseSection;
