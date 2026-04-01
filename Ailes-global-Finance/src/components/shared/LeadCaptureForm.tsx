"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function LeadCaptureForm() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/leads/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Failed to submit");
      }

      setState("success");
      setMessage(data.message ?? "You are on the waitlist.");
      setEmail("");
      setFirstName("");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unexpected error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
      <input
        value={firstName}
        onChange={(event) => setFirstName(event.target.value)}
        type="text"
        placeholder="First name"
        className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-indigo-500 focus:ring-2"
      />
      <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        type="email"
        required
        placeholder="you@example.com"
        className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-indigo-500 focus:ring-2"
      />
      <button
        disabled={state === "loading"}
        className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-70"
      >
        {state === "loading" ? "Submitting..." : "Join Waitlist"}
      </button>
      {message ? (
        <p className={`text-sm ${state === "error" ? "text-red-600" : "text-emerald-700"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
