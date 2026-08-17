"use client";

import { useState } from "react";
import { budgetRanges, projectTypes } from "@/data/form";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const fieldClass =
  "w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]";

type FormState = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  budget: string;
  projectType: string;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  budget: "",
  projectType: "",
  message: "",
};

export function LeadForm({ className }: { className?: string }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("sent");
      setFeedback(data.message || "Thanks — we’ll get back to you soon.");
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to send right now.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-md)] sm:p-8",
        className,
      )}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Full Name *</span>
          <input
            required
            className={fieldClass}
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Alex Johnson"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Company</span>
          <input
            className={fieldClass}
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Company name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Email *</span>
          <input
            required
            type="email"
            className={fieldClass}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="alex@company.com"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Phone *</span>
          <input
            required
            className={fieldClass}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+1 ..."
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Country *</span>
          <input
            required
            className={fieldClass}
            value={form.country}
            onChange={(e) => update("country", e.target.value)}
            placeholder="United States"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Budget *</span>
          <select
            required
            className={fieldClass}
            value={form.budget}
            onChange={(e) => update("budget", e.target.value)}
          >
            <option value="">Select budget</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">Project Type *</span>
          <select
            required
            className={fieldClass}
            value={form.projectType}
            onChange={(e) => update("projectType", e.target.value)}
          >
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium">Message *</span>
          <textarea
            required
            rows={4}
            className={cn(fieldClass, "resize-y")}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell us about your product, timeline, and goals..."
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : siteConfig.ctaQuote}
        </Button>
        {feedback ? (
          <p
            className={cn(
              "text-sm",
              status === "error" ? "text-[var(--danger)]" : "text-[var(--success)]",
            )}
          >
            {feedback}
          </p>
        ) : (
          <p className="text-sm text-[var(--muted)]">
            Or email{" "}
            <a className="font-medium text-[var(--accent)]" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
