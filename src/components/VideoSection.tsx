import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

const VideoSection = () => {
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
          className="relative aspect-video w-full overflow-hidden rounded-sm border border-border bg-secondary/40 group cursor-pointer"
        >
          {/* TODO: sostituire con <video src="..." controls /> oppure <iframe> YouTube/Vimeo */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-secondary/60 to-accent/30 transition-opacity group-hover:opacity-90">
            <PlayCircle className="w-20 h-20 text-primary" strokeWidth={1} />
            <p className="font-body text-sm tracking-widest uppercase text-foreground/70">
              Video di presentazione
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
