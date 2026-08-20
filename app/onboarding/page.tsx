"use client";

import { useUser } from "@/lib/auth/AuthProvider";

/**
 * Placeholder — the real onboarding flow (domain selection, goals,
 * obstacles, etc.) still lives in the Vite prototype (`../app` at the
 * `plan&do` root) and hasn't been migrated here yet. This page exists so
 * the auth routing logic (04) has somewhere real to land and be tested.
 */
export default function OnboardingPage() {
  const { user, loading } = useUser();

  if (loading) return <main className="p-8">טוען...</main>;

  return (
    <main className="p-8" dir="rtl">
      <h1 className="text-2xl font-bold mb-2">אונבורדינג</h1>
      <p className="text-sm opacity-70">
        (placeholder — הזרימה האמיתית עוד לא הועברה מהפרוטוטייפ)
      </p>
      {user && (
        <p className="mt-4 text-xs opacity-50">
          user_id: {user.id} · anonymous: {String(user.is_anonymous)}
        </p>
      )}
    </main>
  );
}
