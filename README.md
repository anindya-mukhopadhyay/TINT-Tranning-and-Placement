# CampusOS — Complete Enterprise Training & Placement ERP (BUILD 1)

> **One Campus. One Platform. Every Opportunity.**  
> Institutional Reference: [Techno International New Town (TINT), Kolkata](https://erp.tint.edu.in/) • MAKAUT Affiliated  
> Visual Reference: CRUPT Enterprise Administration Design Language

---

## 1. Executive Summary & Vision

**CampusOS** is a centralized enterprise Training and Placement Management ERP engineered from scratch for college-level deployments. It unifies all key stakeholders across the campus placement ecosystem into a single, cohesive, role-governed web application:

- **Students**: Self-registration, profile & academic records management, ATS resume locker, rule-based eligibility calculation, application tracking, internal mailbox, and training attendance.
- **Head TPO & Placement Officers**: Corporate relations, company directory, multi-step job creation wizard, application shortlisting, interview scheduling, placement drives, and accreditation reporting.
- **Corporate Recruiters**: Opportunity Corridor (Company Connect) for inbound drive proposals without direct unsupervised posting access to students.
- **HODs & Faculty**: Departmental placement tracking, candidate recommendations, mentee academic audits, and internal communication.
- **Principal & Executive Leadership**: Multi-department placement benchmarks, auditorium allocation sanctions, and executive governance.
- **Technical Trainers**: Live class scheduling and real-time attendance marking that syncs directly with student dashboards.
- **College & Super Administrators**: Role-based access control (RBAC), multi-campus management, and security audit logs.

---

## 2. Design System & CRUPT Visual Reference

The user interface follows the **CRUPT enterprise dashboard visual language** with precision:

- **Outer Background**: `#F3F6FC`
- **Surface / Canvas**: Clean `#FFFFFF` cards with subtle borders (`#E5EAF2`)
- **Left Sidebar**: Crisp `#FFFFFF` sidebar with compact typography and blue active indicators (`#2563EB`)
- **Brand Accents**: Primary Blue (`#2563EB`), Dark Blue (`#173B68`), Deep Navy (`#0F2746`)
- **State Badges**: Success (`#16A34A`), Warning (`#D97706`), Danger (`#DC2626`), Info (`#0284C7`)
- **Typography**: Inter / System Sans-serif with crisp hierarchy (11px micro-stats to 24px headings)
- **Compact KPI StatCards**: Clean numerical values with subtle trend indicators (`+6.4% YoY`)
- **Interactive Visualizations**: Recharts-powered department bar charts, placement conversion donuts, and salary distribution area curves.
- **Theme Support**: Light mode (default) and full Dark mode toggle (`data-theme="dark"`).

---

## 3. Technology Stack

- **Framework**: React.js 19 with Vite 6
- **Routing**: React Router DOM v7
- **Iconography**: Lucide React
- **Data Visualization**: Recharts
- **Styling**: Modular CSS3 with Design Tokens (`tokens.css`, `globals.css`, `layout.css`, `components.css`)
- **State & Local Persistence**: Real-time reactive `localStorage` state engine (`campusos_enterprise_v1`)
- **Backend Readiness**: Service abstraction layer (`firebaseReady.js`) mapped to Cloud Firestore, Firebase Authentication, and Firebase Storage.

---

## 4. Key Interactive Workflows Implemented

1. **Student Self-Registration Wizard**:
   - Step 1: Personal credentials
   - Step 2: MAKAUT academic information (Roll, Reg, Dept, Semester)
   - Step 3: Mock 4-digit OTP email verification
   - Success redirect to Profile Completion.
2. **Resume Management & ATS Preview**:
   - Upload new resume versions, set primary resume, download PDF, and inspect interactive ATS resume preview modal.
3. **Deterministic Rule-Based Eligibility Engine**:
   - Evaluates student's actual marks against company parameters (CGPA, 10th %, 12th %, active backlogs, department, passing year) with side-by-side pass/fail checkmarks.
4. **Student Opportunity Application & Tracking**:
   - Single-click application with duplicate prevention.
   - Real-time recruitment stepper timeline (`Applied` → `Resume Shortlisted` → `Assessment` → `Technical Interview` → `HR Interview` → `Selected / Rejected`).
5. **Company Connect / Opportunity Corridor**:
   - External recruiters submit proposals via `/recruiter/submit-opportunity`.
   - Proposals arrive in TPO Corridor (`/tpo/company-connect`) as `Pending Review`.
   - Head TPO reviews criteria and clicks **Approve & Publish**.
   - Approved opportunity is instantly converted and published for all eligible students.
6. **Cross-Portal Internal Mailbox**:
   - Sending an email from TPO, HOD, Trainer, or Student delivers into the recipient's mailbox across all portals.
7. **Trainer Attendance Synchronization**:
   - Technical trainer marks Present, Absent, or Late in `/trainer/attendance`.
   - Student's attendance dashboard and percentage gauge in `/student/attendance` update immediately.
8. **1-Click Quick Demo Role Switcher**:
   - Topbar dropdown lets reviewers switch instantaneously between all 11 enterprise roles.

---

## 5. Supported Routes & Architecture

### Public Routes
- `/` — Institutional Landing Page
- `/login` — Role-based Demo Login
- `/signup` — Student Self-Registration Wizard
- `/forgot-password` — Password Recovery
- `/verify-email` — Email Verification Screen
- `/pending-approval` — TPO Audit Pending Screen
- `/unauthorized` — Restricted Access Screen

### Student Portal
- `/student/dashboard` — Overview & KPI metrics
- `/student/profile` — Full professional profile editor
- `/student/academics` — Class 10, 12 & Semester-wise SGPA logs
- `/student/resume` — Versioned resume locker & ATS preview
- `/student/documents` — Marksheets & identity documents
- `/student/opportunities` — Approved campus drives
- `/student/opportunities/:id` — Details & Eligibility Matrix
- `/student/applications` — Multi-stage recruitment tracker
- `/student/mailbox` — Institutional internal mailbox
- `/student/notifications` — Alert notification center
- `/student/training` — Technical & aptitude modules
- `/student/attendance` — Session-wise attendance register
- `/student/calendar` — Monthly & weekly placement calendar
- `/student/intelligence` — CampusOS Intelligence (Build 2 AI conceptual preview)

### TPO Portal
- `/tpo/dashboard` — Placement command center
- `/tpo/students` — Student directory, audit modal & CSV export
- `/tpo/companies` — Partner companies catalog & registration
- `/tpo/opportunities` — Multi-step opportunity creation wizard
- `/tpo/applications` — Applications pool & interview scheduler
- `/tpo/drives` — On-campus drive slots & auditorium allocations
- `/tpo/company-connect` — Recruiter opportunity corridor inbox
- `/tpo/compose` — Central broadcast communication hub
- `/tpo/analytics` — Interactive charts & conversion funnels
- `/tpo/reports` — NIRF, NBA, and MAKAUT compliance reports

### Institutional & Administrative Portals
- `/principal/dashboard` & `/principal/approvals` — Executive office & sanctions
- `/hod/dashboard` & `/hod/students` — Departmental placement oversight
- `/faculty/dashboard` — Mentee candidate tracking
- `/recruiter/dashboard` & `/recruiter/submit-opportunity` — Corporate portal
- `/trainer/dashboard` & `/trainer/attendance` — Live trainer console
- `/admin/dashboard` — College admin & user provisioning
- `/super-admin/dashboard` — Multi-campus global enterprise hub

---

## 6. Local Development Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build optimized production bundle
npm run build

# 4. Preview production build
npm run preview -- --port 4173
```
Open `http://localhost:5173` or `http://localhost:4173` in any modern web browser.
