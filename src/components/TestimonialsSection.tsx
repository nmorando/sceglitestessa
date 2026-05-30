import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Ho ritrovato me stessa dopo anni passati a inseguire l'approvazione degli altri. Oggi so chi sono e cosa voglio.",
    name: "Giulia M.",
    role: "Percorso 1:1",
  },
  {
    text: "Il metodo di Aly è diretto, profondo e concreto. In 8 settimane ho cambiato il modo in cui mi parlo e in cui scelgo.",
    name: "Francesca R.",
    role: "Percorso 1:1",
  },
  {
    text: "Per la prima volta ho messo confini senza sentirmi in colpa. Mi sento finalmente intera.",
    name: "Sara D.",
    role: "Community",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-secondary/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4 mb-16"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Le loro parole
          </span>
          <h2 className="heading-lg text-foreground">
            Storie di donne tornate intere
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card p-8 border border-border flex flex-col gap-6"
            >
              <Quote className="w-8 h-8 text-primary/60" strokeWidth={1.5} />
              <p className="body-md text-foreground italic leading-relaxed flex-1">
                "{t.text}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-heading text-lg text-foreground">{t.name}</p>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mt-1">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
