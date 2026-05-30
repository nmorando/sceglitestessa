import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-8"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Tu sei il tuo migliore investimento
          </span>
          <h1 className="heading-xl text-foreground">
            Da bambola rotta
            <br />
            <span className="italic text-primary">a Barbie intera.</span>
          </h1>
          <p className="body-lg text-muted-foreground max-w-lg">
            Ti accompagno a smettere di dipendere dagli altri, mettere confini sani e tornare intera — autentica, libera, protagonista della tua vita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button variant="hero" size="lg" className="px-10 py-6" asChild>
              <a href="https://tally.so/r/LZk0Al" target="_blank" rel="noreferrer">
                Ricomincia da te
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={heroImage}
              alt="Donna in un momento di riflessione e pace interiore"
              className="w-full h-full object-cover"
              width={1280}
              height={1600}
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/40 rounded-full blur-2xl" />
          <div className="absolute -top-4 -right-4 w-32 h-32 bg-secondary rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
