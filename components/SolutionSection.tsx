"use client";

import { motion } from "framer-motion";

const SolutionSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <h2 className="heading-lg text-foreground">
            Da oggi non devi più sopravvivere.
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Ti aiuto a riconoscere cosa ti sta tenendo ferma, a rompere quegli schemi che ti allontanano da te stessa e a costruire una versione di te più sicura, magnetica e autentica.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
