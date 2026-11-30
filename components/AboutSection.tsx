"use client";

import { motion } from "framer-motion";
const aboutImage = "/images/about-image.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={aboutImage}
              alt="Coach in un momento di riflessione"
              className="w-full h-full object-cover"
              loading="lazy"
              width={800}
              height={1000}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6 order-1 lg:order-2"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            La mia storia
          </span>
          <h2 className="heading-lg text-foreground">
            Sono stata dove sei tu.
          </h2>
          <p className="heading-md text-primary italic">
            Da bambola rotta a Barbie intera.
          </p>
          <div className="space-y-4">
            <p className="body-lg text-muted-foreground">
              So cosa significa perdersi cercando di essere abbastanza per gli altri. So cosa vuol dire recitare un copione all'esterno ma sentirsi in mille pezzi dentro. So cosa significa dimenticarsi di essere te stessa.
            </p>
            <p className="body-md text-muted-foreground">
              Prima di aiutare altre donne a scegliersi, ho dovuto imparare a farlo io. Ho ricostruito me stessa pezzo per pezzo.
            </p>
            <p className="body-md text-primary italic">
              Perché nulla cambia se non cambi tu.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
