import Link from "next/link";

export default function AnalyzePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">Action Page</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Resume Analysis Workspace</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">This page is the focused action surface for upload, comparison, and FastAPI submission when you want to analyze one resume against one role.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800">
              Back to dashboard
            </Link>
            <Link href="/resumes" className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800">
              Open resumes
            </Link>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-xl font-semibold text-slate-900">Action checklist</h2>
            <div className="mt-5 space-y-4">
              {[
                ["Upload resume", "PDF or DOCX"],
                ["Paste role description", "Add the target job requirements"],
                ["Call FastAPI", "Send multipart form data to /api/analyze"],
                ["Review recommendations", "Compare match score and missing skills"],
              ].map(([title, detail]) => (
                <div key={title} className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-1 text-sm text-slate-600">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
              <h2 className="text-xl font-semibold text-slate-900">FastAPI settings</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Set `NEXT_PUBLIC_FASTAPI_BASE_URL` in `.env.local` to point this workspace at your backend.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
              <h2 className="text-xl font-semibold text-slate-900">Action shortcuts</h2>
              <div className="mt-4 space-y-3">
                <button type="button" className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Import latest resume
                </button>
                <button type="button" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800">
                  Compare against another role
                </button>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}