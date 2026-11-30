"use client";

import { Instagram, Send, MessageCircle, Mail } from "lucide-react";
import { TITOLARE } from "@/lib/titolare";

const socials = [
  { icon: Instagram, href: "https://instagram.com/", label: "Instagram" },
  { icon: Send, href: "https://t.me/sceglitestessa", label: "Telegram" },
  { icon: MessageCircle, href: "https://wa.me/393000000000", label: "WhatsApp" },
  { icon: Mail, href: "mailto:hello@sceglitestessa.it", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="bg-primary section-padding py-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-heading text-2xl text-primary-foreground">Scegli Te Stessa</p>
          <p className="font-body text-xs tracking-widest uppercase text-primary-foreground/60 mt-2">
            Da bambola rotta a Barbie intera
          </p>
        </div>

        <div className="flex items-center gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <s.icon className="w-5 h-5" strokeWidth={1.5} />
            </a>
          ))}
        </div>

        <p className="font-body text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Tutti i diritti riservati
        </p>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-primary-foreground/15 flex flex-col md:flex-row justify-between items-center gap-4 font-body text-xs text-primary-foreground/70">
        <p className="text-center md:text-left">
          {TITOLARE.nome} · P.IVA {TITOLARE.partitaIva}
        </p>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <a href="/privacy" className="hover:text-primary-foreground">Privacy policy</a>
          <a href="/cookie" className="hover:text-primary-foreground">Cookie policy</a>
          <a href="/intelligenza-artificiale" className="hover:text-primary-foreground">Uso dell&apos;intelligenza artificiale</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
