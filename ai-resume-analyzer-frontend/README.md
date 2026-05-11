This project is a Next.js frontend for ResumeExpert AI. The dashboard posts resume files and job descriptions to a FastAPI backend for analysis.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Set your FastAPI base URL in `.env.local` before analyzing resumes:

```bash
NEXT_PUBLIC_FASTAPI_BASE_URL=http://localhost:8000
```

The frontend sends `POST /api/analyze` with `multipart/form-data` containing:

- `resume_file`: the selected PDF or DOCX file
- `job_description`: the pasted job description text

You can start editing the dashboard by modifying `app/page.tsx` and the backend client in `lib/fastapi.ts`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Inter](https://fonts.google.com/specimen/Inter).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## FastAPI Contract

The frontend expects a FastAPI endpoint at `POST /api/analyze`. The response can use either snake_case or camelCase keys for these top-level fields:

- `matchScore` / `match_score`
- `matchLabel` / `match_label`
- `summary`
- `missingSkills` / `missing_skills`
- `atsCompatibility` / `ats_compatibility`
- `keywordMatch` / `keyword_match`
- `formatting` / `formatting_result`

Each metric should include `title`, `score`, `description`, and `tags`.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
