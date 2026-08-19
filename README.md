# משימות יומיות — Mission Tracker

מערכת יומית לבניית הרגלים מבוססת פסיכולוגיה של שינוי התנהגות (Fogg Behavior
Model, Self-Determination Theory, identity-based habits) — לא עוד "טרקר
הרגלים" גנרי.

## מה האפליקציה עושה

- **אונבורדינג מודרך**: המשתמש בוחר תחומי חיים (משמעת, בריאות, קריירה,
  כספים, יחסים, יצירה, שינה), מגדיר מטרה ומכשול לכל תחום, ועונה על שאלות
  קצרות (רמת משמעת, מוטיבציה, זמן פנוי ביום, שעת הפעילות הטובה ביותר, מה
  גורם לוותר).
- **משימות יומיות מותאמות אישית**: לכל תחום נבנות 3 משימות ברמות שונות
  (מיקרו / מתוכננת / חורגת) על ידי מודל שפה (Gemini), על בסיס הפרופיל
  המלא של המשתמש — לא רשימה גנרית.
- **סטריק וגמישות**: מעקב רצף ימים עם "יום גמישות" אחד (grace day) לפני
  שהרצף נשבר, ומסר נורמליזציה סביב יום 20–25 (המבוסס על מחקר שהרגלים
  אמיתיים נבנים תוך 59–66 יום בממוצע).
- **דירוג**: לוח תוצאות עם ניקוד בלבד — המטרות והמכשולים האישיים נשארים
  פרטיים.

## טכנולוגיות

| שכבה | טכנולוגיה |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router) + TypeScript, כ-PWA |
| עיצוב | Tailwind CSS |
| בסיס נתונים / Auth | [Supabase](https://supabase.com) (Postgres + Anonymous Auth) |
| יצירת משימות | [Gemini API](https://ai.google.dev) (`gemini-3.6-flash`) |
| Hosting | [Vercel](https://vercel.com) |

## מבנה הפרויקט

```
app/            App Router — routes, layouts, pages
components/     קומפוננטות React משותפות
lib/
  supabase/     קליינטים ל-Supabase (browser + server)
  utils.ts      פונקציות עזר משותפות
types/          טיפוסי TypeScript משותפים (Plan, DomainId, StreakData...)
```

## איך להריץ מקומית

1. התקן תלויות:
   ```bash
   npm install
   ```
2. העתק את `.env.local.example` ל-`.env.local` ומלא את המפתחות:
   ```bash
   cp .env.local.example .env.local
   ```
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — מתוך
     Settings → API בפרויקט ה-Supabase שלך.
   - `GEMINI_API_KEY` — מ-[Google AI Studio](https://aistudio.google.com/apikey).
     נשאר בצד שרת בלבד, לעולם לא נחשף לדפדפן.
3. הרץ את שרת הפיתוח:
   ```bash
   npm run dev
   ```
4. פתח [http://localhost:3000](http://localhost:3000).

## סטטוס

פרויקט זה הוא כתיבה מחדש ב-Next.js של פרוטוטייפ שנבנה קודם ב-Vite +
React (זמין בתיקיית `app/` שבשורש `plan&do`, מחוץ לריפו הזה). הלוגיקה
העסקית (חישובי סטריק, בניית ה-prompt למודל, מבנה השאלות) כבר מוכחת
ועובדת שם — המעבר ל-Next.js הוא לצורך Auth אמיתי, מסד נתונים מתמשך,
ו-deploy כ-PWA.
