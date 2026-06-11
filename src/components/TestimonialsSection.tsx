import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import telegram1 from "@/assets/telegram-1.jpg";
import telegram2 from "@/assets/telegram-2.jpg";
import telegram3 from "@/assets/telegram-3.jpg";
import telegram4 from "@/assets/telegram-4.jpg";
import telegram5 from "@/assets/telegram-5.jpg";
import telegram6 from "@/assets/telegram-6.jpg";
import telegram7 from "@/assets/telegram-7.jpg";

const stories = [
  {
    label: "Percorso 1:1",
    name: "Annalisa B.",
    topic: "Comunicazione e confini nelle relazioni",
    startingPoint:
      "Associava il confronto allo scontro e per evitare il conflitto aveva smesso completamente di esprimersi. Accantonava i suoi bisogni, reprimeva la sua voce, spariva dentro le relazioni.",
    workTogether:
      'Insieme abbiamo individuato la credenza alla base ("il confronto distrugge"), costruito una nuova strategia per esprimersi senza paura del giudizio e lavorato sulla sua comunicazione relazionale.',
    quote: "Ho capito che esprimermi non significa fare la guerra.",
    results: [
      "Ha iniziato a esprimersi senza paura del giudizio",
      "Ha compreso che il confronto può essere uno strumento, non una minaccia",
      "Ha sviluppato modalità relazionali più sane e meno angoscianti",
    ],
  },
  {
    label: "Percorso 1:1",
    name: "Vanessa A.",
    topic: "Autostima e dipendenza emotiva",
    startingPoint:
      "Non sapeva chi era né cosa volesse. Cercava costantemente conferme dall'esterno — nelle relazioni, nelle scelte, nel modo in cui si percepiva. Faticava ad esprimersi e a riconoscere i propri bisogni.",
    workTogether:
      "Insieme abbiamo lavorato in profondità sulla sua autostima, costruito abitudini concrete rispondenti ai suoi bisogni reali e tradotto la consapevolezza in azione quotidiana.",
    quote: "Per la prima volta mi sono scelta davvero.",
    results: [
      "Maggiore autostima e conoscenza di sé",
      "Ridotto significativamente il bisogno di approvazione esterna",
      "Nuove modalità di espressione nelle relazioni personali",
    ],
  },
  {
    label: "Percorso 1:1",
    name: "Elisa L.",
    topic: "Reattività emotiva e direzione di vita",
    startingPoint:
      "Reagiva con impulsività, faticava a gestire le emozioni più intense e si sentiva in balia di una confusione profonda — sul presente e ancora di più sul futuro.",
    workTogether:
      "Insieme abbiamo esplorato le sue difficoltà nell'accettazione di sé, individuato i suoi punti di forza reali ed elaborato un piano concreto per costruire una direzione lavorativa più coerente con chi vuole diventare.",
    quote: "Ho smesso di subire le mie emozioni e ho iniziato a scegliere.",
    results: [
      "Maggiore controllo e lucidità emotiva",
      "Nuova direzione lavorativa più in linea con i suoi valori",
      "Maggiore fiducia in sé stessa e nelle sue potenzialità",
    ],
  },
];

const telegramShots = [
  { src: telegram1, alt: "Messaggio Telegram 1", span: "md:col-span-1", offset: "md:translate-y-4" },
  { src: telegram2, alt: "Messaggio Telegram 2", span: "md:col-span-1", offset: "md:translate-y-12" },
  { src: telegram3, alt: "Messaggio Telegram 3", span: "md:col-span-1", offset: "md:translate-y-8" },
  { src: telegram4, alt: "Messaggio Telegram 4", span: "md:col-span-1", offset: "md:-translate-y-2" },
  { src: telegram5, alt: "Messaggio Telegram 5", span: "md:col-span-1", offset: "md:translate-y-2" },
  { src: telegram6, alt: "Messaggio Telegram 6", span: "md:col-span-1", offset: "md:-translate-y-6" },
  { src: telegram7, alt: "Messaggio Telegram 7", span: "md:col-span-2", offset: "md:-translate-y-3" },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-secondary/40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16 text-center"
        >
          <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-primary">
            Le loro parole
          </p>
          <h2 className="font-heading text-4xl font-light leading-tight text-foreground md:text-6xl">
            Testimonianze di Donne Intere
          </h2>
          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Storie reali di donne che hanno scelto di tornare a sé. Percorsi diversi, un unico filo:
            smettere di vivere per approvazione.
          </p>
        </motion.div>

        <div className="space-y-10">
          {stories.map((story, index) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="border border-border bg-card px-6 py-8 md:px-10 md:py-10"
            >
              <div className="border-b border-border/80 pb-8">
                <p className="mb-4 font-body text-xs uppercase tracking-[0.35em] text-primary">
                  {story.label}
                </p>
                <h3 className="font-heading text-3xl font-light leading-none text-foreground md:text-[2.7rem]">
                  {story.name}
                </h3>
                <p className="mt-3 text-base text-muted-foreground md:text-lg">{story.topic}</p>
              </div>

              <div className="space-y-8 py-8">
                <div>
                  <p className="mb-4 font-body text-xs uppercase tracking-[0.35em] text-primary">
                    Il punto di partenza
                  </p>
                  <p className="text-base leading-relaxed text-muted-foreground md:text-[1.05rem] md:leading-[1.75]">
                    {story.startingPoint}
                  </p>
                </div>

                <div>
                  <p className="mb-4 font-body text-xs uppercase tracking-[0.35em] text-primary">
                    Il lavoro insieme
                  </p>
                  <p className="text-base leading-relaxed text-muted-foreground md:text-[1.05rem] md:leading-[1.75]">
                    {story.workTogether}
                  </p>
                </div>

                <div className="border-l-4 border-primary bg-secondary/45 px-6 py-6 md:px-8">
                  <Quote className="mb-3 h-6 w-6 text-primary/60" strokeWidth={1.6} />
                  <p className="font-heading text-2xl italic leading-snug text-foreground md:text-[1.9rem]">
                    "{story.quote}"
                  </p>
                </div>

                <div>
                  <p className="mb-5 font-body text-xs uppercase tracking-[0.35em] text-primary">
                    Dopo il percorso
                  </p>
                  <div className="space-y-3">
                    {story.results.map((result) => (
                      <div key={result} className="flex items-start gap-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} />
                        <p className="text-base leading-relaxed text-muted-foreground md:text-[1.02rem]">
                          {result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-20"
        >
          <div className="mb-14 text-center">
            <p className="mb-5 flex items-center justify-center gap-3 font-body text-xs uppercase tracking-[0.35em] text-primary">
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              Messaggi ricevuti
            </p>
            <h3 className="font-heading text-3xl font-light leading-tight text-foreground md:text-5xl">
              Le loro parole, così come sono arrivate
            </h3>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Screenshot reali di messaggi ricevuti durante e dopo i percorsi.
            </p>
          </div>

          <div className="mx-auto hidden max-w-5xl md:block">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-3 pt-2">
                <img
                  src={telegram7}
                  alt="Messaggio Telegram 7"
                  className="ml-auto w-[82%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
                <img
                  src={telegram5}
                  alt="Messaggio Telegram 5"
                  className="-mt-2 mr-2 ml-auto w-[76%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
              </div>

              <div className="space-y-3 pt-3">
                <img
                  src={telegram3}
                  alt="Messaggio Telegram 3"
                  className="w-[76%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
                <img
                  src={telegram6}
                  alt="Messaggio Telegram 6"
                  className="-mt-1 w-[72%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
                <img
                  src={telegram1}
                  alt="Messaggio Telegram 1"
                  className="-mt-2 ml-2 w-[68%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
                <img
                  src={telegram2}
                  alt="Messaggio Telegram 2"
                  className="-mt-1 w-[74%] rounded-[1.35rem] shadow-sm"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:hidden">
            {[telegram7, telegram5, telegram3, telegram6, telegram1, telegram2].map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Messaggio Telegram ${index + 1}`}
                className="w-full rounded-[1.35rem] shadow-sm"
                loading="lazy"
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="hero" size="lg" className="px-10 py-6" asChild>
              <a href="https://tally.so/r/QKkdoG" target="_blank" rel="noreferrer">
                ANCHE TU PUOI FARCELA - PARLIAMONE
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
