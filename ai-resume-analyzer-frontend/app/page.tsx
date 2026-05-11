"use client";

import type { ChangeEvent } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { analyzeResume, type AnalysisMetric, type AnalysisResponse, type AnalysisViewModel } from "@/lib/fastapi";

const defaultJobDescription = `Seeking a Senior Software Engineer with 5+ years of experience in React, Next.js, Node.js, cloud infrastructure, and strong collaboration skills.`;

const demoAnalysis: AnalysisViewModel = {
  matchScore: 78,
  matchLabel: "Strong Candidate",
  atsCompatibility: {
    score: 85,
    title: "ATS Compatibility",
    description: "Your format is highly readable by automated systems. Minor font issues detected.",
    tags: ["Parsable Structure", "Standard Fonts"],
    tone: "success",
  },
  keywordMatch: {
    score: 60,
    title: "Keyword Match",
    description: "Missing several critical keywords from the target job description.",
    tags: ["GraphQL", "Docker", "Jest"],
    tone: "danger",
  },
  formatting: {
    score: 95,
    title: "Formatting",
    description: "Excellent use of whitespace, consistent bullet points, and appropriate section headers.",
    tags: ["Readable", "Well Structured"],
    tone: "primary",
  },
  summary:
    "Results-driven Senior Software Engineer with over 7 years of experience designing, developing, and deploying scalable web applications. Expertise in React ecosystem, Node.js backend services, and AWS infrastructure.",
  missingSkills: ["GraphQL", "Docker", "Jest"],
};

const resumeSections = [
  {
    title: "Summary",
    body:
      "Results-driven Senior Software Engineer with over 7 years of experience designing, developing, and deploying scalable web applications. Expertise in React ecosystem, Node.js backend services, and AWS infrastructure. Proven track record of leading cross-functional teams to deliver high-impact features that improve user engagement and operational efficiency.",
  },
  {
    title: "Experience",
    entries: [
      {
        company: "TechCorp Solutions",
        role: "Lead Frontend Engineer",
        period: "2020 - Present",
        bullets: [
          "Architected and migrated legacy monolith to a modern React/Next.js micro-frontend architecture, improving page load speeds by 40%.",
          "Mentored a team of 4 junior developers, establishing code review practices and CI/CD pipelines using GitHub Actions.",
          "Collaborated with product and design to implement a unified design system, reducing design-to-development time by 25%.",
        ],
      },
      {
        company: "InnoSoft Inc.",
        role: "Software Engineer",
        period: "2017 - 2020",
        bullets: [
          "Developed RESTful APIs using Node.js and Express to support a new mobile application platform.",
          "Optimized database queries in PostgreSQL, reducing average response time for critical endpoints by over 150ms.",
        ],
      },
    ],
  },
] as const;

type MetricTone = AnalysisMetric["tone"];

function safeScore(value: number) {
  return Math.max(0, Math.min(100, value));
}

function getBadgeClasses(tone: MetricTone) {
  switch (tone) {
    case "success":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "danger":
      return "bg-rose-50 text-rose-800 border-rose-200";
    default:
      return "bg-sky-50 text-sky-800 border-sky-200";
  }
}

function getAccentClasses(tone: MetricTone) {
  switch (tone) {
    case "success":
      return "bg-emerald-500";
    case "danger":
      return "bg-rose-500";
    default:
      return "bg-sky-500";
  }
}

function normalizeAnalysis(response: AnalysisResponse): AnalysisViewModel {
  const atsCompatibility = response.atsCompatibility ?? response.ats_compatibility;
  const keywordMatch = response.keywordMatch ?? response.keyword_match;
  const formatting = response.formatting ?? response.formatting_result;

  return {
    matchScore: safeScore(response.matchScore ?? response.match_score ?? demoAnalysis.matchScore),
    matchLabel: response.matchLabel ?? response.match_label ?? demoAnalysis.matchLabel,
    summary: response.summary ?? demoAnalysis.summary,
    missingSkills: response.missingSkills ?? response.missing_skills ?? demoAnalysis.missingSkills,
    atsCompatibility: {
      title: atsCompatibility?.title ?? demoAnalysis.atsCompatibility.title,
      score: safeScore(atsCompatibility?.score ?? demoAnalysis.atsCompatibility.score),
      description: atsCompatibility?.description ?? demoAnalysis.atsCompatibility.description,
      tags: atsCompatibility?.tags ?? demoAnalysis.atsCompatibility.tags,
      tone: "success",
    },
    keywordMatch: {
      title: keywordMatch?.title ?? demoAnalysis.keywordMatch.title,
      score: safeScore(keywordMatch?.score ?? demoAnalysis.keywordMatch.score),
      description: keywordMatch?.description ?? demoAnalysis.keywordMatch.description,
      tags: keywordMatch?.tags ?? demoAnalysis.keywordMatch.tags,
      tone: "danger",
    },
    formatting: {
      title: formatting?.title ?? demoAnalysis.formatting.title,
      score: safeScore(formatting?.score ?? demoAnalysis.formatting.score),
      description: formatting?.description ?? demoAnalysis.formatting.description,
      tags: formatting?.tags ?? demoAnalysis.formatting.tags,
      tone: "primary",
    },
  };
}

function Gauge({ value }: { value: number }) {
  const score = safeScore(value);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-40 w-40">
      <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="transparent" stroke="currentColor" strokeWidth="8" className="text-slate-200" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-blue-600 transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-semibold tracking-tight text-slate-900">{score}</span>
        <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Match</span>
      </div>
    </div>
  );
}

function MetricCard({ title, score, description, tags, tone }: AnalysisMetric) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
      <div className={`absolute inset-y-0 left-0 w-1 ${getAccentClasses(tone)}`} />
      <div className="pl-3">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
          </div>
          <span className="text-lg font-semibold text-slate-900">{score}%</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${getBadgeClasses(tone)}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState(defaultJobDescription);
  const [analysis, setAnalysis] = useState<AnalysisViewModel>(demoAnalysis);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("Showing local demo analysis until FastAPI responds.");

  const backendBaseUrl = process.env.NEXT_PUBLIC_FASTAPI_BASE_URL?.trim() || "http://localhost:8000";
  const backendUrlLabel = new URL("/api/analyze", backendBaseUrl).toString();

  async function handleAnalyze() {
    if (!selectedFile) {
      setStatusMessage("Choose a resume file before sending it to FastAPI.");
      return;
    }

    if (!jobDescription.trim()) {
      setStatusMessage("Add a job description so FastAPI can compare keywords.");
      return;
    }

    setIsAnalyzing(true);
    setStatusMessage(`Sending resume and job description to ${backendUrlLabel}.`);

    try {
      const response = await analyzeResume({
        resumeFile: selectedFile,
        jobDescription,
      });

      setAnalysis(normalizeAnalysis(response));
      setStatusMessage("Live FastAPI analysis loaded successfully.");
    } catch (error) {
      console.error(error);
      setAnalysis(demoAnalysis);
      setStatusMessage("FastAPI is unavailable or returned an error, so the dashboard is showing demo analysis instead.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
    if (file) {
      setStatusMessage(`Loaded ${file.name}. Ready to send it to FastAPI.`);
    }
  }

  return (
    <div className="min-h-screen text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">ResumeExpert AI</p>
            <h1 className="text-lg font-semibold text-slate-900">FastAPI Resume Dashboard</h1>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <Link className="border-b-2 border-blue-600 pb-5 text-sm font-semibold text-blue-700" href="/">
              Dashboard
            </Link>
            <Link className="pb-5 text-sm font-medium text-slate-600 transition hover:text-blue-700" href="/resumes">
              My Resumes
            </Link>
            <Link className="pb-5 text-sm font-medium text-slate-600 transition hover:text-blue-700" href="/job-descriptions">
              Job Descriptions
            </Link>
          </nav>
          <div className="flex items-center gap-3 text-slate-600">
            <button className="rounded-full p-2 transition hover:bg-slate-100 hover:text-blue-700" type="button" aria-label="Notifications">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
            </button>
            <button className="rounded-full p-2 transition hover:bg-slate-100 hover:text-blue-700" type="button" aria-label="Settings">
              <span className="material-symbols-outlined text-[22px]">settings</span>
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-900 to-slate-600 text-sm font-semibold text-white shadow-sm">
              AR
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[1600px] flex-col overflow-hidden lg:flex-row">
        <aside className="w-full shrink-0 border-r border-slate-200 bg-white/80 px-5 py-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] backdrop-blur lg:w-[380px] lg:px-6">
          <div className="space-y-6">
            <section>
              <h2 className="text-base font-semibold text-slate-900">Upload Resume</h2>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50/70"
              >
                <span className="material-symbols-outlined text-4xl text-slate-400">upload_file</span>
                <p className="mt-3 text-sm font-medium text-slate-700">Drag and drop your PDF or DOCX here</p>
                <p className="mt-1 text-xs text-slate-500">or click to browse files</p>
              </button>
              <input ref={fileInputRef} className="hidden" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-blue-600">description</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">{selectedFile?.name ?? "Alex_Rivera_Resume_v4.pdf"}</p>
                    <p className="text-xs text-slate-500">{selectedFile ? `${Math.ceil(selectedFile.size / 1024)} KB` : "Demo resume attached"}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="flex min-h-[240px] flex-col">
              <h2 className="text-base font-semibold text-slate-900">Target Job Description</h2>
              <p className="mt-2 text-sm text-slate-500">Paste the job description to tailor the analysis request sent to FastAPI.</p>
              <textarea
                className="mt-3 min-h-[240px] flex-1 rounded-3xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                placeholder="e.g. Seeking a Senior Software Engineer with 5+ years of experience in React, Node.js, and cloud infrastructure..."
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
              />
            </section>

            <section className="space-y-3">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,99,235,0.22)] transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="material-symbols-outlined text-[20px]">{isAnalyzing ? "progress_activity" : "analytics"}</span>
                {isAnalyzing ? "Analyzing with FastAPI..." : "Analyze Resume"}
              </button>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">Backend</p>
                <p className="mt-1 break-all text-xs text-slate-500">POST {backendUrlLabel}</p>
                <p className="mt-3 leading-6">{statusMessage}</p>
                <Link
                  href="/analyze"
                  className="mt-4 inline-flex rounded-full bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                >
                  Open analysis workspace
                </Link>
              </div>
            </section>
          </div>
        </aside>

        <section className="relative flex-1 overflow-y-auto border-x border-slate-200 bg-[linear-gradient(180deg,rgba(248,250,252,0.9),rgba(241,245,249,0.7))] px-4 py-8 sm:px-6 lg:px-10">
          <div className="mx-auto flex w-full max-w-[840px] justify-center">
            <div className="min-h-[1080px] w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] lg:p-12">
              <header className="border-b border-slate-200 pb-6 text-center">
                <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Alex Rivera</h2>
                <p className="mt-2 text-lg font-semibold text-blue-700">Senior Software Engineer</p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span>San Francisco, CA</span>
                  <span aria-hidden="true">•</span>
                  <span>alex.rivera@email.com</span>
                  <span aria-hidden="true">•</span>
                  <span>linkedin.com/in/arivera</span>
                </div>
              </header>

              <div className="mt-8 space-y-8">
                {resumeSections.map((section) => (
                  <section key={section.title}>
                    <h3 className="border-b border-slate-200 pb-2 text-sm font-semibold uppercase tracking-[0.24em] text-slate-900">{section.title}</h3>
                    {"body" in section ? (
                      <p className="mt-4 text-base leading-8 text-slate-600">{section.body}</p>
                    ) : (
                      <div className="mt-4 space-y-6">
                        {section.entries.map((entry) => (
                          <article key={`${entry.company}-${entry.role}`}>
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                              <h4 className="text-sm font-semibold text-slate-900">{entry.company}</h4>
                              <span className="text-xs text-slate-500">{entry.period}</span>
                            </div>
                            <p className="mt-1 text-sm italic text-blue-700">{entry.role}</p>
                            <ul className="mt-3 space-y-2 pl-5 text-base leading-7 text-slate-600">
                              {entry.bullets.map((bullet) => (
                                <li key={bullet} className="list-disc">
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </div>

          <div className="fixed bottom-24 left-1/2 z-20 -translate-x-1/2 lg:left-[calc(50%+190px-180px)]">
            <div className="rounded-full border border-white/70 bg-white/80 p-1 shadow-xl backdrop-blur-xl">
              <div className="flex items-center rounded-full bg-slate-100 p-1">
                <button className="rounded-full bg-blue-700 px-6 py-2 text-sm font-semibold text-white shadow-sm" type="button">
                  Original
                </button>
                <button className="rounded-full px-6 py-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900" type="button">
                  Optimized
                </button>
              </div>
            </div>
          </div>

          <div className="fixed bottom-8 left-1/2 z-20 -translate-x-1/2 lg:left-[calc(50%+190px-180px)]">
            <div className="flex items-center gap-4 rounded-full border border-white/70 bg-white/80 px-4 py-2 shadow-xl backdrop-blur-xl">
              <button className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-700" type="button" aria-label="Zoom out">
                <span className="material-symbols-outlined text-[20px]">zoom_out</span>
              </button>
              <span className="text-sm font-medium text-slate-600">100%</span>
              <button className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-700" type="button" aria-label="Zoom in">
                <span className="material-symbols-outlined text-[20px]">zoom_in</span>
              </button>
            </div>
          </div>
        </section>

        <aside className="w-full shrink-0 border-l border-slate-200 bg-white/90 px-5 py-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] backdrop-blur lg:w-[360px] lg:px-6">
          <div className="sticky top-6 space-y-6">
            <section className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">Match Analysis</h2>
              <div className="mt-6 flex flex-col items-center">
                <Gauge value={analysis.matchScore} />
              </div>
              <div className="mt-4 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  {analysis.matchLabel}
                </span>
              </div>
            </section>

            <div className="space-y-4">
              <MetricCard {...analysis.atsCompatibility} />
              <MetricCard {...analysis.keywordMatch} />
              <MetricCard {...analysis.formatting} />
            </div>

            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <h3 className="text-sm font-semibold text-slate-900">Missing Skills</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {analysis.missingSkills.map((skill) => (
                  <span key={skill} className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{analysis.summary}</p>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}
