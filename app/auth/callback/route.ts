import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next");
  if (!code) return NextResponse.redirect(`${origin}/login?errore=1`);

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(`${origin}/login?errore=1`);

  if (next?.startsWith("/") && !next.startsWith("//")) return NextResponse.redirect(`${origin}${next}`);
  const { data: admin } = await supabase.rpc("is_admin");
  return NextResponse.redirect(`${origin}${admin ? "/admin" : "/area-personale"}`);
}
