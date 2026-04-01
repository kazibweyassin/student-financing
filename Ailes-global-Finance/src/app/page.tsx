import Link from "next/link";

import { LeadCaptureForm } from "@/components/shared/LeadCaptureForm";

const howItWorks = [
  "Apply online with your academic and financial details",
  "Get assessed based on program and career ROI",
  "Receive ISA terms with no collateral required",
  "Start repayment only after graduation and employment",
];

const benefits = [
  "No collateral or co-signer required",
  "Zero payment during qualified unemployment",
  "Designed for African students going global",
  "Fast status updates and reminders",
  "Transparent income-share repayment terms",
  "Student-first support throughout your journey",
];

const faqs = [
  {
    q: "How much can I access?",
    a: "Qualified students can access between $5,000 and $50,000 based on total cost and profile review.",
  },
  {
    q: "When does repayment start?",
    a: "Repayment starts after graduation and grace period, and only when you are employed.",
  },
  {
    q: "How is repayment calculated?",
    a: "You pay an agreed percentage of gross salary, usually 3-5%, over 5-7 years.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          Ailes Student Financing
        </span>
        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Study abroad now. Repay later through fair income-share terms.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
          We help African students fund tuition and living costs with ISA financing, without collateral or co-signers.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/apply" className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
            Start Application
          </Link>
          <Link href="/dashboard" className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100">
            Open Dashboard
          </Link>
        </div>

        <LeadCaptureForm />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">How it works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {howItWorks.map((item, index) => (
            <article key={item} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-indigo-700">Step {index + 1}</p>
              <p className="mt-2 text-sm text-slate-700">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">Why students choose us</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <article key={item} className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
              {item}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">FAQ</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((item) => (
            <article key={item.q} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-semibold">{item.q}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
