"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessione } from "@/lib/supabase/server";
import { STATI } from "@/lib/leads";

export async function aggiornaLead(formData: FormData) {
  const { supabase, admin } = await getSessione();
  if (!admin) redirect("/login");
  const id = String(formData.get("id"));
  const stato = String(formData.get("stato"));
  const note = String(formData.get("note") ?? "").trim() || null;
  if (!STATI[stato]) return;
  await supabase.from("leads").update({ stato, note }).eq("id", id);
  revalidatePath("/admin");
  revalidatePath(`/admin/lead/${id}`);
  redirect(`/admin/lead/${id}?salvato=1`);
}

export async function eliminaLead(formData: FormData) {
  const { supabase, admin } = await getSessione();
  if (!admin) redirect("/login");
  await supabase.from("leads").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin");
  redirect("/admin");
}
