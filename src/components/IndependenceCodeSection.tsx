import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const pillars = [
  { n: "01", title: "Sicurezza", desc: "Delimita i tuoi confini personali senza più paura." },
  { n: "02", title: "Autenticità", desc: "Smetti di tradire te stessa per andare bene agli altri." },
  { n: "03", title: "Coerenza", desc: "Scegli ciò che ti fa stare bene, senza più rincorrere l'approvazione." },
  { n: "04", title: "Autostima", desc: "Riconosci il tuo valore indipendentemente dalle opinioni altrui." },
  { n: "05", title: "Responsabilità", desc: "Prendi in mano le redini della tua vita, scelta dopo scelta." },
  { n: "06", title: "Allineamento", desc: "Vivi in coerenza con chi sei davvero, senza più compromessi." },
  { n: "07", title: "Indipendenza", desc: "Diventa protagonista della tua vita: libera, intera, centrata." },
];

const IndependenceCodeSection = () => {
  return (
    <section id="codice" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4 mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Il cuore del mio metodo
          </span>
          <h2 className="heading-lg text-foreground">
            Il Codice dell'<span className="italic">Indipendenza</span>
          </h2>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            Questi sette pilastri sono gli step che emergono dal percorso insieme a me o nel mio programma. Ognuno di questi pilastri lavora su una parte diversa della tua vita: dai confini che ti aiutano a smettere di dire sempre sì, fino alla sicurezza interna che ti permette di scegliere te stessa senza paura del giudizio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-background p-8 space-y-3 hover:bg-secondary/30 transition-colors"
            >
              <p className="font-heading text-3xl text-primary/70 italic">{p.n}</p>
              <h3 className="heading-md text-foreground">{p.title}</h3>
              <p className="body-md text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Button variant="hero" size="lg" className="px-10 py-6" asChild>
            <a href="https://tally.so/r/WOq5ER" target="_blank" rel="noreferrer">
              NON SAI ANCORA SE FA PER TE? INIZIA DA QUI
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default IndependenceCodeSection;
