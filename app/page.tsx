import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Auth-gated redirect logic — must never be statically cached (a cached
// redirect decision for one user could be served to another).
export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // proxy.ts bootstraps an anonymous session on first visit, so this
  // should be rare — but handle it rather than assume it can't happen
  // (e.g. Anonymous Sign-ins disabled on the Supabase project).
  if (!user) {
    redirect("/onboarding");
  }

  const { data: existingUser } = await supabase
    .from("users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  redirect(existingUser ? "/today" : "/onboarding");
}
