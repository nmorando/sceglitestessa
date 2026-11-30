"use client";

import { motion } from "framer-motion";

const problems = [
  "Fai fatica a dire quello che pensi davvero",
  "Cerchi conferme nelle relazioni",
  "Accetti cose che non vuoi per paura di perdere l'altro",
  "Ti senti persa e senza una direzione che senti davvero tua",
  "Hai paura del giudizio e così finisci per cercare sempre l'approvazione",
];

const ProblemSection = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="heading-lg text-foreground mb-12">
            Forse ti suona familiare...
          </h2>
        </motion.div>

        <div className="space-y-5 mb-12">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-start gap-4 text-left"
            >
              <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
              <p className="body-md text-foreground">{problem}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="heading-md text-primary italic"
        >
          "Non sei rotta. Hai solo imparato a cercarti nel posto sbagliato."
        </motion.p>
      </div>
    </section>
  );
};

export default ProblemSection;
