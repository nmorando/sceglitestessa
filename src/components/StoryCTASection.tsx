import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

const StoryCTASection = () => {
  return (
    <section className="bg-background px-6 py-14 md:px-12 lg:px-20 xl:px-32">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Button variant="hero" size="lg" className="px-10 py-6 text-center" asChild>
            <a href="https://tally.so/r/LZk0Al" target="_blank" rel="noreferrer">
              SI MI RICONOSCO IN QUESTO VIAGGIO - VOGLIO SAPERNE DI PIÙ
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default StoryCTASection;
