import Link from "next/link";

const resumes = [
  {
    name: "Alex_Rivera_Resume_v4.pdf",
    status: "Ready for analysis",
    updatedAt: "Updated 2 hours ago",
    tags: ["PDF", "ATS friendly", "React"],
  },
  {
    name: "Alex_Rivera_Resume_optimized.docx",
    status: "Optimized version",
    updatedAt: "Updated yesterday",
    tags: ["DOCX", "Tailored", "Node.js"],
  },
  {
    name: "Frontend_Lead_Portfolio.pdf",
    status: "Archived",
    updatedAt: "Updated last week",
    tags: ["Portfolio", "Leadership", "UI"],
  },
];

export default function ResumesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">Action Page</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">My Resumes</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Manage uploaded resumes, review their analysis status, and send the best version into FastAPI.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800">
              Back to dashboard
            </Link>
            <button type="button" className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(37,99,235,0.2)] transition hover:bg-blue-800">
              Upload new resume
            </button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {resumes.map((resume) => (
            <article key={resume.name} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{resume.name}</h2>
                  <p className="mt-2 text-sm text-slate-500">{resume.updatedAt}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{resume.status}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {resume.tags.map((tag) => (
                  <span key={tag} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button type="button" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                  View
                </button>
                <button type="button" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-800">
                  Analyze
                </button>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-xl font-semibold text-slate-900">Upload queue</h2>
            <div className="mt-4 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-700">Drop a PDF or DOCX here to add a new resume</p>
              <p className="mt-2 text-xs text-slate-500">This page can be wired to FastAPI upload endpoints next.</p>
            </div>
          </div>
          <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
            <div className="mt-5 space-y-3">
              <button type="button" className="w-full rounded-2xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                Generate optimized version
              </button>
              <button type="button" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800">
                Compare selected resumes
              </button>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}