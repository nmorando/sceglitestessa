"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

/** Se l'utente è loggata con Google, ne ricaviamo nome ed email per precompilare i moduli. */
export function useUtente() {
  const [utente, setUtente] = useState<User | null>(null);
  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => setUtente(data.user));
  }, []);
  return {
    utente,
    nome: (utente?.user_metadata?.full_name as string) || (utente?.user_metadata?.name as string) || "",
    email: utente?.email || "",
  };
}
