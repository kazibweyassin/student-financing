# Ailes Student Financing - Project Specification

**Project Start Date:** April 1, 2026  
**Status:** Planning Phase  
**Owner:** Kazibwe Yassin

---

## 1. Executive Summary

Student Financing is a **separate, independent project** from Ailes Global Scholarships.

**Mission:** Enable African students to afford global education through income-share agreements (ISA), without collateral or co-signers.

**Business Model:** Income-Share Agreements (ISA)
- Students borrow $5,000-$50,000 for tuition + living costs
- Repay 3-5% of gross salary for 5-7 years after graduation
- Zero payment if unemployed during grace period

**Target Market:** African students (18-35) seeking to study abroad in UK, USA, Canada, Germany, Australia

**Revenue:** 60-70% margins on ISA repayments

---

## 2. Why This Business Model Works in Africa

### Market Size
- **TAM:** 500,000+ African students studying/wanting to study abroad annually
- **SAM:** 50,000 students who can't access scholarships
- **SOM (Year 1):** 100-200 students

### Competitive Advantages
1. **WhatsApp-native** - repayment tracking via WhatsApp/SMS
2. **No collateral** - assesses based on university + program ROI
3. **Kodo integration** - automatic payment reminders via WhatsApp automation
4. **Recurring revenue** - 5-7 year repayment cycle per student
5. **Proven model** - Andela, Purdue, Lambda School use ISAs successfully

### Why Better Than Scholarships
| Metric | Scholarships | Student Financing |
|--------|--------------|-------------------|
| Revenue/student | $0-50 (if any) | $3,000-12,000 (6yr ISA) |
| Customer segment | Top 5% | Bottom 95% |
| Repeatable | Low | High |
| Margin | 5-15% | 60-70% |
| Revenue predictability | Random | Recurring |

---

## 3. Technical Architecture

### Tech Stack
- **Frontend:** Next.js 14 (React 18)
- **Backend:** Next.js API Routes (Node.js runtime)
- **Database:** PostgreSQL (Prisma ORM)
- **Hosting:** Vercel
- **Email:** Brevo / Resend
- **Payments:** Pesapal (for future loan disbursements)
- **SMS/WhatsApp:** Kodo integration (future)

### Project Structure
```
ailes-financing/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx
│   ├── apply/                # Application flow
│   │   ├── page.tsx
│   │   ├── personal.tsx
│   │   ├── academic.tsx
│   │   └── financial.tsx
│   ├── dashboard/            # Student dashboard (post-application)
│   │   ├── page.tsx
│   │   ├── profile.tsx
│   │   ├── loan-status.tsx
│   │   └── payments.tsx
│   └── api/
│       ├── leads/
│       │   ├── subscribe/route.ts      # Email collection
│       │   └── track/route.ts           # Analytics
│       ├── applications/
│       │   ├── route.ts                 # POST new application
│       │   ├── [id]/route.ts            # GET/PUT single application
│       ├── loans/
│       │   ├── [id]/route.ts            # Loan status
│       │   └── [id]/payments/route.ts   # Payment history
│       └── webhooks/
│           ├── pesapal/route.ts         # Payment confirmations
│           └── kodo/route.ts            # WhatsApp callbacks
├── components/
│   ├── ui/
│   ├── forms/
│   ├── layouts/
│   └── shared/
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── email.ts
│   └── calculations.ts
├── prisma/
│   └── schema.prisma
├── public/
├── styles/
└── .env.local
```

---

## 4. Database Schema

### Core Models

```prisma
model StudentFinancingLead {
  id            String    @id @default(cuid())
  email         String    @unique
  firstName     String?
  lastName      String?
  phone         String?
  country       String?
  
  // Application tracking
  status        String    @default("LEAD")  // LEAD → QUALIFIED → APPLIED → APPROVED → ACTIVE → REPAYING
  source        String    @default("landing_page")
  utm_source    String?
  utm_campaign  String?
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  @@index([email, status])
}

model LoanApplication {
  id              String    @id @default(cuid())
  leadId          String    @unique
  
  // Personal info
  firstName       String
  lastName        String
  email           String    @unique
  phone           String
  dateOfBirth     DateTime
  country         String
  
  // Academic info
  currentDegree   String    // Bachelor's, Master's, PhD
  targetUniversity String
  targetProgram   String
  targetCountry   String
  expectedStart   DateTime
  
  // Financial info
  totalCost       Float     // In USD
  tuitionCost     Float
  livingExpenses  Float
  requestedAmount Float     // How much they need to borrow
  otherfunding    Float?    // Scholarships, family support, etc.
  
  // Employment
  currentlyWorking Boolean
  jobTitle        String?
  salary          Float?    // Current salary (for assessment)
  
  // ISA Terms
  isaPercentage   Float     @default(3.5)  // 3-5% of salary
  isaMaxYears     Int       @default(6)    // 5-7 years
  graceMonths     Int       @default(6)    // Grace period after graduation
  
  // Approval
  status          String    @default("PENDING")  // PENDING → REVIEW → APPROVED → REJECTED → ACTIVE
  approvedAmount  Float?
  approvalDate    DateTime?
  approverNotes   String?
  
  // Tracking
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  submittedAt     DateTime?
  
  // Relations
  lead            StudentFinancingLead @relation(fields: [leadId], references: [id])
  documents       Document[]
  loan            Loan?
  
  @@index([status, email])
}

model Loan {
  id                  String    @id @default(cuid())
  applicationId       String    @unique
  
  // Loan terms
  principalAmount     Float     // Amount borrowed
  isaPercentage       Float     // 3-5% of salary
  maxRepaymentYears   Int       // 5-7 years
  graceMonthsEndDate  DateTime  // When they start paying
  
  // Current status
  status              String    @default("ACTIVE")  // ACTIVE → COMPLETED → DEFAULT
  totalRepaid         Float     @default(0)
  remainingBalance    Float
  
  // Employment tracking
  currentSalary       Float?
  lastSalaryUpdate    DateTime?
  employmentStatus    String?   // EMPLOYED, UNEMPLOYED, SELF_EMPLOYED
  
  // Disbursement
  disbursementDate    DateTime?
  disbursementTo      String?   // University account / Student account
  
  // Timeline
  createdAt           DateTime  @default(now())
  updatedAt           DateTime  @updatedAt
  estimatedEndDate    DateTime
  
  // Relations
  application         LoanApplication @relation(fields: [applicationId], references: [id])
  payments            Payment[]
  documents           Document[]
  
  @@index([status, id])
}

model Payment {
  id          String    @id @default(cuid())
  loanId      String
  
  // Payment details
  amount      Float
  dueDate     DateTime
  paidDate    DateTime?
  status      String    @default("PENDING")  // PENDING → PAID → OVERDUE → FAILED
  
  // Payment method
  method      String    // PESAPAL, BANK_TRANSFER, MOBILE_MONEY
  reference   String?   // Payment reference for reconciliation
  
  // Tracking
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  loan        Loan      @relation(fields: [loanId], references: [id])
  
  @@index([loanId, status])
}

model Document {
  id              String    @id @default(cuid())
  
  // Relationships
  applicationId   String?
  loanId          String?
  
  // Document details
  type            String    // PASSPORT, TRANSCRIPT, ADMISSION_LETTER, PROOF_OF_PAYMENT
  filename        String
  fileUrl         String    // S3 URL
  fileSize        Int       // In bytes
  uploadedAt      DateTime  @default(now())
  
  application     LoanApplication? @relation(fields: [applicationId], references: [id])
  loan            Loan?     @relation(fields: [loanId], references: [id])
  
  @@index([applicationId, loanId])
}

model User {
  id              String    @id @default(cuid())
  email           String    @unique
  password        String?
  firstName       String?
  lastName        String?
  
  // Relations to applications
  applications    LoanApplication[]
  
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}
```

---

## 5. MVP Features (Phase 1)

### Landing Page
- ✅ Hero section with value prop
- ✅ How it works (4 steps)
- ✅ Why choose us (6 benefits)
- ✅ FAQ
- ✅ Email collection with lead capture

### Application Flow
- Form: Personal info (name, email, phone, country)
- Form: Academic info (current degree, target uni, program, country)
- Form: Financial info (total cost, requested amount, other funding)
- Form: Employment info (current job, salary)
- Document upload (proof of admission, transcripts)

### Admin Dashboard (Internal)
- List of all applications + leads
- Filter by status (PENDING, APPROVED, REJECTED)
- Individual application review + approval interface
- Bulk actions (approve, reject, contact)

### Student Dashboard (Post-Application)
- Application status
- Loan details (if approved)
- Payment history (once active)
- WhatsApp notification settings

---

## 6. Integration Points

### Kodo Integration (WhatsApp Automation)
```
Event: Loan Approved
→ Send WhatsApp: "Congratulations! Your loan is approved. Click here to verify employment."

Event: Payment Due
→ Send SMS/WhatsApp 7 days before due date
→ Send reminder 1 day before
→ Send notification on payment date

Event: Payment Received
→ Send WhatsApp confirmation + receipt
```

### Pesapal Integration
- Student verifies employment + enters salary
- System calculates ISA amount due
- Student initiates payment via Pesapal
- Webhook updates payment status in database

### Email Automation (Brevo/Resend)
```
Welcome email (on signup)
Application confirmation (on submit)
Approval/Rejection email
Loan active notification
Payment reminders
Repayment history digest (monthly)
```

---

## 7. Revenue Model

### Unit Economics (Per Student)

**Loan:**
- Principal: $15,000
- ISA Rate: 4% (average)
- Repayment Period: 6 years (72 months)

**Assumed Graduate Salary:** $40,000/year gross

**Monthly Repayment:** $40,000 × 0.04 ÷ 12 = **$133/month**

**Total Revenue (6 years):** $133 × 72 = **$9,576**

**Costs:**
- Risk/Default (assume 20%): $1,915
- Ops/Support (assume 15%): $1,436
- Payment processing (2.5%): $240

**Profit per student:** $9,576 - $1,915 - $1,436 - $240 = **$5,985** (62.5% margin)

### Scaling

| Year | Students | Portfolio | Monthly Revenue | Annual Revenue |
|------|----------|-----------|-----------------|----------------|
| Y1 | 50 | $750k | $2,200 | $26,400 |
| Y2 | 150 | $2.25m | $8,000 | $96,000 |
| Y3 | 300 | $4.5m | $18,500 | $222,000 |
| Y4 | 500 | $7.5m | $32,500 | $390,000 |
| Y5 | 1,000 | $15m | $65,000 | $780,000 |

---

## 8. Deployment & Launch

### Pre-Launch Checklist
- [ ] Separate GitHub repo created: `ailes-financing`
- [ ] Vercel deployment configured
- [ ] PostgreSQL database set up (separate from Ailes)
- [ ] Environment variables configured (.env.local)
- [ ] Landing page live
- [ ] Email collection working
- [ ] Admin dashboard accessible
- [ ] Kodo API integration tested (later)

### Go-Live Steps
1. Deploy landing page to `financing.ailesglobal.com`
2. Add link from Ailes Global homepage
3. Launch soft beta (50-100 signups)
4. Collect feedback from applicants
5. Iterate on application flow
6. Launch full beta (500+ signups)

---

## 9. Next Actions

**Week 1:**
1. Create new Next.js project: `ailes-financing`
2. Build landing page + email collection
3. Deploy to Vercel
4. Set up PostgreSQL + Prisma
5. Create admin dashboard (basic version)

**Week 2:**
1. Build application form (4-step flow)
2. Create student dashboard
3. Integrate Brevo for emails
4. Test full application → approval flow

**Week 3:**
1. Create payment tracking UI
2. Integrate Kodo webhooks (WhatsApp)
3. Set up admin controls for loan management
4. Begin beta testing with 10-20 real students

**Week 4:**
1. Iterate based on feedback
2. Add document verification
3. Launch soft beta

---

## 10. Key Contacts & Resources

- **Email Automation:** Brevo API docs
- **Payments:** Pesapal sandbox + production
- **WhatsApp:** Kodo integration (ask founder)
- **Hosting:** Vercel deployments
- **Database:** Prisma + PostgreSQL

---

## 11. Financial Projections (Year 1)

**Startup Costs:**
- Development: $5,000 (outsource or spend time)
- Hosting/Infrastructure: $500/year
- Regulatory/Legal: $2,000
- Marketing: $3,000
- **Total Initial:** $10,500

**Operating Costs (Monthly):**
- Hosting: $50
- Email: $50
- Payment processing: Variable (2.5%)
- Support: $500 (part-time)
- **Total Monthly:** ~$600 base + variable

**Revenue (Conservative - 50 students Year 1):** $26,400

**Profit (Year 1):** $26,400 - ($600 × 12) - $10,500 = **$3,300**

**But:** This compounds. By Year 3 with 300 students, you're doing $222k annually with 60%+ margins.

---

## 12. Risk Mitigations

| Risk | Mitigation |
|------|-----------|
| Student default | Conservative lending (only top universities), income verification post-graduation |
| Regulatory issues | Consult lawyer in target countries (Kenya, Nigeria, Uganda first) |
| Competition | Move fast, focus on WhatsApp-first UX, build network effect |
| Scaling payments | Use Pesapal + local payment methods (M-Pesa, Airtel) |
| Loan management | Build robust dashboard, automate reminders via Kodo |

---

## END OF SPEC

**Created:** April 1, 2026  
**Last Updated:** April 1, 2026  
**Status:** Ready for Development

For questions or updates, reference this document before starting the ailes-financing project.
