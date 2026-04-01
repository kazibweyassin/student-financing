import Link from "next/link";

const steps = [
  { href: "/apply/personal", title: "Personal Information" },
  { href: "/apply/academic", title: "Academic Details" },
  { href: "/apply/financial", title: "Financial & Employment" },
];

export default function ApplyPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Application Flow</h1>
      <p className="mt-3 text-slate-600">Complete each step to submit your ISA application.</p>

      <ul className="mt-8 space-y-3">
        {steps.map((step, index) => (
          <li key={step.href}>
            <Link className="block rounded-lg border border-slate-200 p-4 hover:bg-slate-50" href={step.href}>
              <span className="mr-3 rounded bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">
                Step {index + 1}
              </span>
              {step.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
