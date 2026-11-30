"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Users, MessageCircle } from "lucide-react";

const perks = [
  { icon: Heart, text: "Sentirti capita e accolta" },
  { icon: Users, text: "Crescere insieme ad altre donne" },
  { icon: MessageCircle, text: "Ricevere guida e supporto" },
];

const CommunitySection = () => {
  return (
    <section id="community" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6 mb-12"
        >
          <h2 className="heading-lg text-foreground">
            Non devi farlo da sola
          </h2>
          <p className="body-lg text-muted-foreground">
            Entra in uno spazio privato dove puoi crescere, condividere e sentirti compresa.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10"
        >
          {perks.map((perk, i) => (
            <div key={i} className="flex flex-col items-center gap-3 p-6 bg-secondary rounded-lg">
              <perk.icon className="w-6 h-6 text-primary" />
              <p className="body-md text-foreground font-medium">{perk.text}</p>
            </div>
          ))}
        </motion.div>

        <Button variant="hero" size="lg" className="px-12 py-6">
          Entra nella community
        </Button>
      </div>
    </section>
  );
};

export default CommunitySection;
