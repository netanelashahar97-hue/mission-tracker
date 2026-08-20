import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Placeholder — the real "today" tab (daily tasks, streak, etc.) still
 * lives in the Vite prototype and hasn't been migrated here yet. This
 * page exists so the auth routing logic (04) has somewhere real to land.
 */
export default async function TodayPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/onboarding");

  const { data: userRow } = await supabase
    .from("users")
    .select("id, name")
    .eq("id", user.id)
    .maybeSingle();

  if (!userRow) redirect("/onboarding");

  return (
    <main className="p-8" dir="rtl">
      <h1 className="text-2xl font-bold mb-2">היום</h1>
      <p className="text-sm opacity-70">(placeholder — טאב המשימות עוד לא הועבר מהפרוטוטייפ)</p>
      <p className="mt-4 text-xs opacity-50">
        שלום {userRow.name} · user_id: {user.id}
      </p>
    </main>
  );
}
