window.CFG = {
 "name": "InternHub",
 "accent": "#8B5CF6",
 "accent2": "#10B981",
 "arch": {
  "cols": [
   [
    {
     "t": "Next.js + MUI",
     "s": "3 role dashboards"
    }
   ],
   [
    {
     "t": "Express REST API",
     "s": "rate-limited"
    },
    {
     "t": "Socket.IO",
     "s": "recruiter ⇄ student chat"
    }
   ],
   [
    {
     "t": "Better Auth",
     "s": "sessions"
    },
    {
     "t": "Role middleware",
     "s": "student · recruiter · cell"
    },
    {
     "t": "Nodemailer",
     "s": "status emails"
    }
   ],
   [
    {
     "t": "Drizzle ORM",
     "s": "typed SQL · migrations"
    },
    {
     "t": "PostgreSQL",
     "s": "applications lifecycle"
    }
   ]
  ],
  "edges": [
   [
    "Next.js + MUI",
    "Express REST API"
   ],
   [
    "Next.js + MUI",
    "Socket.IO"
   ],
   [
    "Express REST API",
    "Better Auth"
   ],
   [
    "Express REST API",
    "Role middleware"
   ],
   [
    "Express REST API",
    "Nodemailer"
   ],
   [
    "Role middleware",
    "Drizzle ORM"
   ],
   [
    "Drizzle ORM",
    "PostgreSQL"
   ]
  ]
 },
 "decisions": [
  {
   "t": "Authorisation on the server",
   "b": "Three roles share one application lifecycle; middleware decides who can see or change it, not hidden buttons."
  },
  {
   "t": "Model the lifecycle first",
   "b": "Applied → Interviewed → Offer → Hired lives in Postgres with typed Drizzle queries; dashboards are views on it."
  },
  {
   "t": "Test what hurts students",
   "b": "Jest integration tests run auth and offer flows against a Dockerised test database."
  }
 ],
 "stack": [
  "Next.js",
  "Material UI",
  "Express",
  "Drizzle ORM",
  "PostgreSQL",
  "Better Auth",
  "Socket.IO",
  "Nodemailer",
  "Jest",
  "Docker"
 ],
 "metrics": [
  {
   "raw": "3",
   "l": "user roles on one pipeline"
  },
  {
   "raw": "7",
   "l": "application statuses tracked"
  }
 ],
 "skills": [
  "Role-based access control",
  "Data modelling",
  "Full-stack JavaScript",
  "Integration testing"
 ],
 "person": {
  "name": "Monish Puttu",
  "role": "Software engineer · full-stack, AI & ML systems",
  "links": [
   "github.com/monishputtu",
   "monishputtu.com"
  ],
  "status": "Open to opportunities"
 }
};
