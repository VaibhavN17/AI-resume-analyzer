export type AnalysisMetric = {
  title: string;
  score: number;
  description: string;
  tags: string[];
  tone: "success" | "danger" | "primary";
};

export type AnalysisViewModel = {
  matchScore: number;
  matchLabel: string;
  summary: string;
  missingSkills: string[];
  atsCompatibility: AnalysisMetric;
  keywordMatch: AnalysisMetric;
  formatting: AnalysisMetric;
};

export type AnalysisResponse = Partial<{
  matchScore: number;
  match_score: number;
  matchLabel: string;
  match_label: string;
  summary: string;
  missingSkills: string[];
  missing_skills: string[];
  atsCompatibility: Partial<AnalysisMetric>;
  ats_compatibility: Partial<AnalysisMetric>;
  keywordMatch: Partial<AnalysisMetric>;
  keyword_match: Partial<AnalysisMetric>;
  formatting: Partial<AnalysisMetric>;
  formatting_result: Partial<AnalysisMetric>;
}>;

const defaultBaseUrl = "http://localhost:8000";

function resolveApiUrl(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_FASTAPI_BASE_URL?.trim() || defaultBaseUrl;
  return new URL(path, baseUrl).toString();
}

export async function analyzeResume({
  resumeFile,
  jobDescription,
}: {
  resumeFile: File;
  jobDescription: string;
}): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("resume_file", resumeFile);
  formData.append("job_description", jobDescription);

  const response = await fetch(resolveApiUrl("/api/analyze"), {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`FastAPI request failed with status ${response.status}`);
  }

  return (await response.json()) as AnalysisResponse;
}