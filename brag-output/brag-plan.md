# /brag plan — InternHub

**What it is:** A campus placements & internship management platform connecting students, recruiters and the college placement cell.
**Who it's for:** Students hunting internships, recruiters hiring from campus, and placement officers running the process.
**What sets it apart:** One pipeline for all three roles — a student's application moves from Applied → Interview Scheduled → Interviewed → Offer, and everyone sees it.
**Most impressive claim:** The whole placement lifecycle, from job post approval to offer letter, in one place.
**Visual hook:** A single application card whose status climbs from "Applied" to "Offer Approved".
**Tone:** polished — clean, confident, product-launch.
**Share caption:** "From Apply to Offer — one hub."

## Visual identity (from the code)
- MUI theme from `frontend/src/lib/themeRegistry.jsx`: primary `#8b5cf6`, background `#f1f5f9`, text `#0f172a` / `#64748b`, success `#10b981`
- Font: the app uses the system stack (`-apple-system, Segoe UI, Roboto`); Inter is used in the video as the closest available match
- Status names from `formatStatus` in `frontend/src/modules/Dashboard/Student.jsx` (Applied, Interview Scheduled, Interviewed, Offer Pending, Offer Approved)
- Screens + data (Sneha Patel ECE23-058, Adobe PM Intern ₹17.58 LPA, Deloitte Business Analyst ₹34.22 LPA, Post Management 7/18/30) rebuilt from the real screenshots in `frontend/public/S*.png`, `R*.png`, `P*.png`

## Storyboard (21s, 1920×1080 @ 30fps)
| # | Time | Scene | On screen |
|---|------|-------|-----------|
| 1 | 0.0–3.3 | **Hook** | "From Apply to Offer." — Sneha Patel's status climbs Applied → Interview Scheduled → Interviewed → Offer Approved |
| 2 | 3.3–6.5 | **Reveal** | InternHub + "Campus placements & internships — for students, recruiters and the placement cell." |
| 3 | 6.5–10.3 | **Students** | Available Opportunities; Apply Now → ✓ Applied, Applied Posts 3 → 4 |
| 4 | 10.3–14.5 | **Recruiters** | Applications for Adobe — PM Intern; Manage → Send Offer Letter (17.58 LPA) → Offer Pending |
| 5 | 14.5–18.3 | **Placement cell** | Post Management; approve Infosys Business Analyst post, counters update |
| 6 | 18.3–21.0 | **Outro** | "Every placement. One hub." + 1intern-hub.vercel.app |

## Sound
E major, 96 bpm, restrained pad and pluck; status-step pops rising in pitch, chime on "Offer Approved", impact on the reveal, clicks + soft chimes on each action.

## Recruiter cut (36 s, no narration)
The current `brag.mp4` is aimed at recruiters and hiring managers: the product story above, then an engineering segment and a "Built by" end card. No voice-over.

| Time | Segment |
|------|---------|
| 0–18.3 s | Product cut (scenes above) |
| 18.3–29.9 s | **Under the hood**: architecture (Next.js + MUI → Express REST API / Socket.IO → Better Auth / Role middleware / Nodemailer → Drizzle ORM / PostgreSQL) → **Why it's built this way** (3 decisions) → **Stack & results** |
| 29.9–32.3 s | Product outro |
| 32.3–end | **Built by Monish Puttu**: Software engineer · full-stack, AI & ML systems · this project shows Role-based access control, Data modelling, Full-stack JavaScript, Integration testing · github.com/monishputtu · monishputtu.com |

Engineering decisions shown:
1. **Authorisation on the server** — Three roles share one application lifecycle; middleware decides who can see or change it, not hidden buttons.
2. **Model the lifecycle first** — Applied → Interviewed → Offer → Hired lives in Postgres with typed Drizzle queries; dashboards are views on it.
3. **Test what hurts students** — Jest integration tests run auth and offer flows against a Dockerised test database.

Stack: Next.js, Material UI, Express, Drizzle ORM, PostgreSQL, Better Auth, Socket.IO, Nodemailer, Jest, Docker
Metrics: 3 (user roles on one pipeline); 7 (application statuses tracked)

Sources for re-rendering are in `brag-output/src/` (composition, `tech.config.js`, `audio.json`); rebuild with the `project-showcase` skill's `recruiter_cut.py`.
