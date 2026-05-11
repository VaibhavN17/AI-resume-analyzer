import Link from "next/link";

const jobDescriptions = [
  {
    role: "Senior Software Engineer",
    company: "Northstar AI",
    keywords: ["React", "Node.js", "AWS", "GraphQL"],
    match: "83% fit",
  },
  {
    role: "Frontend Platform Lead",
    company: "BluePeak Labs",
    keywords: ["Design systems", "Next.js", "Testing", "Accessibility"],
    match: "76% fit",
  },
  {
    role: "Full Stack Engineer",
    company: "Orbit Commerce",
    keywords: ["TypeScript", "FastAPI", "Docker", "PostgreSQL"],
    match: "81% fit",
  },
];

export default function JobDescriptionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700">Action Page</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Job Descriptions</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Collect target roles, extract keywords, and keep them ready for matching against uploaded resumes.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800">
              Back to dashboard
            </Link>
            <button type="button" className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(16,185,129,0.2)] transition hover:bg-emerald-800">
              Add job description
            </button>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-xl font-semibold text-slate-900">New job description</h2>
            <div className="mt-4 space-y-4">
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white" placeholder="Role title" />
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white" placeholder="Company or team" />
              <textarea className="min-h-48 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white" placeholder="Paste the full job description here..." />
              <button type="button" className="w-full rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
                Save and analyze keywords
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-xl font-semibold text-slate-900">Saved roles</h2>
            <div className="mt-4 space-y-4">
              {jobDescriptions.map((item) => (
                <article key={`${item.company}-${item.role}`} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                      <p className="text-sm text-slate-500">{item.company}</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">{item.match}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.keywords.map((keyword) => (
                      <span key={keyword} className="rounded-lg border border-white bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}