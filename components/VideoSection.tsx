"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const VideoSection = () => {
  // Il video di YouTube si carica solo dopo il clic: prima nessun contatto con i server di Google.
  const [attivo, setAttivo] = useState(false);
  return (
    <section id="video" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Conosciamoci
          </span>
          <h2 className="heading-lg text-foreground">
            Lascia che ti racconti chi sono
          </h2>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            Un breve video per presentarmi, raccontarti la mia storia e capire se possiamo camminare insieme.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video w-full overflow-hidden rounded-sm border border-border bg-secondary/40"
        >
          {attivo ? (
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/7PErEQ3uD4g?autoplay=1"
              title="Video di presentazione"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setAttivo(true)}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center"
              aria-label="Guarda il video di presentazione (si carica da YouTube)"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
                <Play className="ml-1 h-8 w-8" strokeWidth={1.5} fill="currentColor" />
              </span>
              <span className="font-heading text-2xl text-foreground">Guarda il video</span>
              <span className="max-w-md font-body text-xs text-muted-foreground">
                Il video si carica da YouTube (Google), che potrebbe usare cookie o tecnologie simili. Cliccando
                accetti di caricarlo. Dettagli nella{" "}
                <a href="/cookie" onClick={(e) => e.stopPropagation()} className="underline hover:text-primary">
                  cookie policy
                </a>
                .
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
