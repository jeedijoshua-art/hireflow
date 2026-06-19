# HireFlow 🌊

**HireFlow is an AI-powered Candidate Evaluation Platform designed to help organizations evaluate candidates using AI before human interviews begin.**

The platform contains two independent, highly specialized AI products: the **AI Interview Analyzer** (Behavioral Intelligence) and the **Resume Intelligence Interviewer** (Technical Intelligence).

---

## 🏗 Architecture & Tech Stack

HireFlow has been architected for scalability, performance, and clear module isolation across a three-developer team. 

**Frontend:**
- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router DOM
- Zustand (State Management)
- Lucide React (Icons)

**Backend:**
- Node.js & Express
- TypeScript
- Neon PostgreSQL (Serverless Database)
- Drizzle ORM
- JWT Authentication
- Cloudinary (PDF / Video Storage)

---

## 🚀 Products & Team Structure

To ensure a conflict-free workflow, the repository is structured into distinct domain modules, each owned by a specific developer.

### Platform Owner: Joshua
**Responsibilities:** Global UI/UX, Authentication, Database Design, Shared Components, Deployment.
**Workspace:** `src/app/`, `src/shared/`, `src/pages/`, `backend/`

### Product 01: AI Interview Analyzer (Owner: Vishnu)
**Responsibilities:** Behavioral interview evaluation (eye contact, expressions, confidence).
**Workspace:** `src/modules/InterviewAnalyzer/`

### Product 02: Resume Intelligence Interviewer (Owner: Charan)
**Responsibilities:** Resume parsing, adaptive technical questioning, and PDF reports.
**Workspace:** `src/modules/ResumeIntelligence/`

---

## 🗂 Folder Structure

\`\`\`
hireflow/
├── backend/                  # Node.js + Express Backend
│   ├── src/
│   │   ├── controllers/      # Route handlers
│   │   ├── database/         # Neon Postgres connection
│   │   ├── middleware/       # JWT and error handling
│   │   ├── routes/           # API endpoints
│   │   ├── schemas/          # Drizzle ORM schemas
│   │   ├── services/         # Business logic & Cloudinary
│   │   ├── utils/            # Helper functions
│   │   └── server.ts         # Express entry point
│   └── package.json          # Backend dependencies
│
├── src/                      # React Frontend
│   ├── app/                  # Providers, Global Store, Router, Layouts
│   ├── modules/              # Isolated Product Domains
│   │   ├── InterviewAnalyzer/
│   │   └── ResumeIntelligence/
│   ├── pages/                # Top-level Routing Pages
│   ├── services/             # API client services
│   └── shared/               # Shared UI (Cards, Buttons, Navbar, Theme)
│
├── .env.example              # Environment variable templates
├── package.json              # Frontend dependencies
└── README.md                 # You are here
\`\`\`

---

## 🗄 Database Strategy (Neon PostgreSQL)

We use Drizzle ORM to interface with our serverless Neon database. The schema is defined in `backend/src/schemas/index.ts`.

**Core Tables:**
- \`users\` (Platform users / Recruiters)
- \`candidates\` (Interviewees)
- \`interviews\` (Metadata for specific interview sessions)
- \`behavior_reports\` (Output data from the AI Interview Analyzer)
- \`resume_reports\` (Output data from the Resume Intelligence Interviewer)
- \`analytics\` (Aggregated scores and hiring recommendations)

---

## 🔐 Authentication Strategy

HireFlow uses a custom **JWT (JSON Web Token)** authentication architecture.
1. The backend verifies credentials against the `users` table via Drizzle.
2. A JWT is issued and passed to the frontend.
3. The frontend stores the JWT securely and attaches it as a Bearer token to all protected API requests.

*(Note: We have officially migrated away from Supabase).*

---

## ⚙️ Installation & Development Setup

### Prerequisites
- Node.js (v18+)
- A [Neon](https://neon.tech/) PostgreSQL Database URL
- A [Cloudinary](https://cloudinary.com/) Account

### 1. Clone & Install
\`\`\`bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
\`\`\`

### 2. Environment Variables
Duplicate the `.env.example` file and rename it to `.env`. Fill in your actual credentials:
\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Run Development Servers
You will need two terminal windows.

**Terminal 1 (Frontend):**
\`\`\`bash
npm run dev
\`\`\`

**Terminal 2 (Backend):**
\`\`\`bash
cd backend
npm run dev
\`\`\`

---

## 🤝 Development Workflow & Git Rules

To prevent merge conflicts, all developers must adhere to the following Git workflow:

**Branches:**
- \`main\` (Production ready code ONLY)
- \`joshua-dev\` (Platform/Core updates)
- \`vishnu-dev\` (Interview Analyzer updates)
- \`charan-dev\` (Resume Intelligence updates)

**Rules:**
1. **NEVER commit directly to \`main\`.**
2. Work exclusively in your designated feature branch (e.g., \`git checkout vishnu-dev\`).
3. Only modify files within your designated workspace folder unless previously discussed.
4. Pull from \`main\` frequently to keep your branch updated: \`git pull origin main\`.
5. Submit a Pull Request (PR) to merge your changes into \`main\`.

---

## 🗺 Roadmap
- [x] Initial UI/UX Polish
- [x] Frontend architectural restructuring
- [x] Migrate from Supabase to Node/Neon
- [ ] Implement backend JWT Authentication
- [ ] Connect Drizzle ORM to frontend services
- [ ] Build AI Interview Analyzer Dashboard
- [ ] Build Resume Intelligence Dashboard
