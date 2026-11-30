"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, NotebookPen, FileText } from "lucide-react";

const products = [
  {
    icon: NotebookPen,
    title: "Mini Agenda Independent",
    desc: "Una compagna quotidiana per allenare scelte coraggiose e piccole rivoluzioni interiori.",
    cta: "Scopri",
  },
  {
    icon: BookOpen,
    title: "Diario Independent Code",
    desc: "Un journal guidato sui sette pilastri dell'indipendenza femminile.",
    cta: "Scopri",
  },
  {
    icon: FileText,
    title: "PDF — 7 Principi",
    desc: "Un mini-libro digitale: anticipazione del mio futuro libro sull'indipendenza emotiva.",
    cta: "Scarica",
  },
];

const ShopSection = () => {
  return (
    <section id="shop" className="section-padding bg-accent/15">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4 mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Strumenti pratici
          </span>
          <h2 className="heading-lg text-foreground">
            Porta il <span className="italic">Mio metodo</span> nella tua vita
          </h2>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            Diari, agende e materiali che anticipano il mio futuro libro — per lavorare su di te ogni giorno.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-card border border-border p-8 flex flex-col gap-5 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-secondary rounded-full">
                <p.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="heading-md text-foreground">{p.title}</h3>
              <p className="body-md text-muted-foreground flex-1">{p.desc}</p>
              <Button variant="hero-outline" size="lg" className="w-full">
                {p.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
