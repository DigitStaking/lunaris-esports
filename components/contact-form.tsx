"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
  website: string;
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  topic: "General Inquiry",
  message: "",
  consent: false,
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus({ type: "idle", message: "" });
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully.",
      });

      setForm(initialState);
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err.message || "Failed to send message.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <h2 className="text-2xl font-black uppercase sm:text-3xl">
        Send A Message
      </h2>

      <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
        Use The Form Below To Share Your Inquiry. For Fastest Response On
        Partnerships And Business Opportunities, Email Us Directly.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <input
          type="text"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              First Name
            </label>
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
              className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30"
              placeholder="First Name"
            />
          </div>

          <div>
            <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              Last Name
            </label>
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
              className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30"
              placeholder="Last Name"
            />
          </div>
        </div>

        <div>
          <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            Email Address
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30"
            placeholder="Your Email Address"
          />
        </div>

        <div>
          <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            Choose A Topic
          </label>
          <select
            value={form.topic}
            onChange={(e) => updateField("topic", e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
          >
            <option>General Inquiry</option>
            <option>Partnership Opportunity</option>
            <option>Tournament Collaboration</option>
            <option>Creator Collaboration</option>
            <option>Media / Press</option>
          </select>
        </div>

        <div>
          <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            Comments / Questions
          </label>
          <textarea
            rows={6}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/30"
            placeholder="Tell Us More About Your Inquiry"
          />
        </div>

        <div className="border border-white/10 bg-black/40 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-white/60">
            Data Processing Consent
          </p>
          <label className="mt-3 flex items-start gap-3 text-sm leading-6 text-white/70">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              className="mt-1"
            />
            <span>
              By Sending This Form, You Agree With The Storage And Handling Of
              Your Information For Contact Purposes.
            </span>
          </label>
        </div>

        {status.type !== "idle" ? (
          <div
            className={`border px-4 py-3 text-sm ${
              status.type === "success"
                ? "border-green-500/30 bg-green-500/10 text-green-300"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {status.message}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 border border-[#D5182A] bg-[#D5182A] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Mail size={16} />
            {sending ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}