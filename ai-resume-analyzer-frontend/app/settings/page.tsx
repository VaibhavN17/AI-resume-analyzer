import Link from "next/link";

const preferences = [
  ["Backend URL", "NEXT_PUBLIC_FASTAPI_BASE_URL"],
  ["Default export format", "PDF"],
  ["Analysis style", "Concise, recruiter-friendly"],
  ["Theme", "Light dashboard"],
];

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-700">Action Page</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Configure the dashboard behavior, API endpoint, and analysis defaults for your FastAPI setup.</p>
          <Link href="/" className="mt-5 inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-800">
            Back to dashboard
          </Link>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          {preferences.map(([label, value]) => (
            <article key={label} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">{value}</p>
              <input className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white" placeholder={`Update ${label.toLowerCase()}`} />
            </article>
          ))}
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
          <h2 className="text-xl font-semibold text-slate-900">Action buttons</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-violet-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-800">
              Save settings
            </button>
            <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-800">
              Reset defaults
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}