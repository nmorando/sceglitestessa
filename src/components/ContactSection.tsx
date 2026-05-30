import { motion } from "framer-motion";
import { MessageCircle, Mail, Send } from "lucide-react";

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    desc: "Scrivimi direttamente per info e candidature",
    cta: "Apri WhatsApp",
    href: "https://wa.me/393895049447",
    color: "bg-[#25D366]/10 text-[#25D366]",
  },
  {
    icon: Send,
    label: "Canale Telegram",
    desc: "Aggiornamenti, riflessioni e contenuti gratuiti",
    cta: "Entra nel canale",
    href: "https://t.me/theindependenceclub",
    color: "bg-[#0088cc]/10 text-[#0088cc]",
  },
  {
    icon: Mail,
    label: "Email",
    desc: "Sceglierti può iniziare con una conversazione",
    cta: "Scrivimi",
    href: "https://tally.so/r/QKkdoG",
    color: "bg-primary/10 text-primary",
  },
];

const ContactSection = () => {
  return (
    <section id="contatti" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4 mb-14"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary">
            Restiamo in contatto
          </span>
          <h2 className="heading-lg text-foreground">
            Scegli il canale che senti più tuo
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map((c, i) => (
            <motion.a
              key={i}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border p-8 flex flex-col items-center text-center gap-4 hover:border-primary transition-colors group"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${c.color}`}>
                <c.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="heading-md text-foreground">{c.label}</h3>
              <p className="body-md text-muted-foreground">{c.desc}</p>
              <span className="font-body text-xs tracking-widest uppercase text-primary mt-2 group-hover:underline">
                {c.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
