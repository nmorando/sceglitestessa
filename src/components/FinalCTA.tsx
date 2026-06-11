import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const FinalCTA = () => {
  return (
    <section className="section-padding bg-primary">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <h2 className="heading-lg text-primary-foreground">
            Non devi più sopravvivere.
          </h2>
          <p className="body-lg text-primary-foreground/80 italic">
            Ogni volta che scegli te stessa rompi la versione di te che sopravviveva.
          </p>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary-foreground/70 pt-2">
            Tu sei il tuo migliore investimento
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button
              variant="outline"
              size="lg"
              className="px-10 py-6 font-body tracking-widest uppercase text-xs rounded-none border-2 border-primary-foreground bg-primary-foreground text-primary hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <a href="https://tally.so/r/WOq5ER" target="_blank" rel="noreferrer">
                SCOPRI DA DOVE INIZIARE
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
