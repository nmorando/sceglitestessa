"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "La mia storia", href: "#about" },
  { label: "Il Mio Metodo", href: "#codice" },
  { label: "Percorsi", href: "#program" },
  { label: "Testimonianze di Donne Intere", href: "#testimonials" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="/" className="font-heading text-2xl font-semibold text-primary tracking-wide">
          Scegli Te Stessa
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-wide text-foreground/70 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="/area-personale" className="font-body text-sm tracking-wide text-foreground/70 hover:text-primary transition-colors">
            Accedi
          </a>
          <a
            href="/candidatura"
            className="font-body text-xs tracking-widest uppercase bg-primary text-primary-foreground px-6 py-2.5 hover:bg-primary/85 transition-colors"
          >
            Ricomincia da te
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-primary">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-sm text-foreground/70 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <a href="/area-personale" className="font-body text-sm text-foreground/70 hover:text-primary">
                Accedi
              </a>
              <a
                href="/candidatura"
                onClick={() => setOpen(false)}
                className="font-body text-xs tracking-widest uppercase bg-primary text-primary-foreground px-6 py-2.5 text-center"
              >
                Ricomincia da te
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
