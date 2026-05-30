import { motion } from "framer-motion";
import { Eye, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Eye,
    title: "Esplorazione",
    description: "Riconosci le tue catene invisibili, le convinzioni che stanno bloccando il tuo potere personale e gli schemi che stanno guidando la tua vita senza che tu te ne renda conto.",
  },
  {
    icon: Sparkles,
    title: "Trasformazione",
    description: "Rompi i blocchi emotivi e i pattern limitanti che si ripetono nella tua vita e costruisci nuove prospettive più allineate alla donna che vuoi diventare.",
  },
  {
    icon: ArrowRight,
    title: "Azione",
    description: "Scegliti senza più sentirti in colpa. Metti te stessa al primo posto attraverso nuove abitudini, confini e comportamenti coerenti alla nuova te.",
  },
];

const MethodSection = () => {
  return (
    <section id="method" className="section-padding bg-secondary">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="heading-lg text-foreground text-center mb-16"
        >
          Ecco cosa rende diverso il mio Metodo
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center space-y-4"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center bg-card rounded-full border border-border">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                Passo {i + 1}
              </span>
              <h3 className="heading-md text-foreground">{step.title}</h3>
              <p className="body-md text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
