import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">Student Dashboard</h1>
      <p className="mt-2 text-slate-600">Track your application, loan status, and repayments.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link href="/dashboard/profile" className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50">Profile</Link>
        <Link href="/dashboard/loan-status" className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50">Loan Status</Link>
        <Link href="/dashboard/payments" className="rounded-lg border border-slate-200 p-4 hover:bg-slate-50">Payments</Link>
      </div>
    </main>
  );
}
