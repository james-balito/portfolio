"use client";

import { useState } from "react";
import { Button } from "../button";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { CheckCircle, X, Loader2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const MONO = { fontFamily: "var(--Jetbrains-Mono)" };
const SERIF = { fontFamily: "var(--Instrument-Serif)", fontStyle: "italic" };

const LINKS = [
  { label: "Email", value: "jamesbalito@gmail.com", href: "mailto:jamesbalito@gmail.com", Icon: HiOutlineMail },
  { label: "GitHub", value: "james-balito", href: "https://github.com/james-balito", Icon: FaGithub },
  { label: "LinkedIn", value: "in/jamesbalito", href: "https://www.linkedin.com/in/jamesbalito/", Icon: FaLinkedin },
];

const FIELDS = [
  { name: "name", label: "Full name", type: "text", max: 100, placeholder: "John Doe", auto: "name", wide: false },
  { name: "email", label: "Email", type: "email", max: 200, placeholder: "john@example.com", auto: "email", wide: false },
  { name: "subject", label: "Subject", type: "text", max: 200, placeholder: "Project collaboration", auto: "off", wide: true },
] as const;

// text-base on phones stops iOS from zooming into the field
const INPUT =
  "w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-base sm:text-sm text-[var(--text-color)] placeholder:text-[var(--text-color)]/30 transition-colors focus:border-[var(--secondary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--secondary-color)]/20";
const LABEL = "mb-2 block text-xs text-[var(--text-color)]/70";

const EMPTY = { name: "", email: "", subject: "", message: "" };

type Toast = { message: string; type: "success" | "error" } | null;

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<Toast>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!navigator.onLine) {
      showToast("No internet connection. Please check your network.", "error");
      return;
    }

    setIsSubmitting(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
        signal: controller.signal,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to send message");

      setFormData(EMPTY);
      showToast("Message sent successfully! I'll get back to you soon.", "success");
    } catch (error: unknown) {
      if (!(error instanceof Error)) {
        showToast("An unexpected error occurred. Please try again.", "error");
      } else if (error.name === "AbortError") {
        showToast("Request timed out. Please try again.", "error");
      } else if (/Failed to fetch|NetworkError/.test(error.message)) {
        showToast("Unable to connect to server. Please try again later.", "error");
      } else {
        showToast(error.message || "Failed to send message.", "error");
      }
    } finally {
      clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-start gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-sm ${
            toast.type === "success"
              ? "border-green-500/30 bg-green-500/15 text-green-700 dark:text-green-400"
              : "border-red-500/30 bg-red-500/15 text-red-700 dark:text-red-400"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle className="h-5 w-5 shrink-0" />
          ) : (
            <X className="h-5 w-5 shrink-0" />
          )}
          <p className="min-w-0 flex-1 break-words text-xs" style={MONO}>
            {toast.message}
          </p>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification">
            <X className="h-4 w-4 opacity-60 hover:opacity-100" />
          </button>
        </div>
      )}

      <section id="contact" className="w-full px-4 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <div className="min-w-0 text-center lg:text-left">
            <h1 className="mb-5 text-4xl text-[var(--text-color)] lg:text-5xl" style={SERIF}>
              Connect with Me
            </h1>
            <p
              className="mx-auto mb-10 max-w-md text-sm leading-relaxed text-[var(--text-color)]/70 lg:mx-0"
              style={MONO}
            >
              Have a project in mind, an opportunity to collaborate, or just want
              to chat? Drop me a message and let's build something great
              together.
            </p>

            <ul className="mx-auto max-w-md divide-y divide-[var(--border-color)] border-y border-[var(--border-color)] text-left lg:mx-0">
              {LINKS.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-4 py-4 text-[var(--text-color)]/80 transition-colors hover:text-[var(--secondary-color)]"
                    style={MONO}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs opacity-60">{label}</span>
                      <span className="block break-all text-sm">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column */}
          <form
            onSubmit={handleSubmit}
            className="grid min-w-0 grid-cols-1 content-start gap-5 rounded-2xl border border-[var(--border-color)] p-5 sm:grid-cols-2 sm:p-8"
            style={MONO}
          >
            {FIELDS.map((f) => (
              <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
                <label htmlFor={f.name} className={LABEL}>
                  {f.label}
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  value={formData[f.name]}
                  onChange={handleChange}
                  required
                  maxLength={f.max}
                  placeholder={f.placeholder}
                  autoComplete={f.auto}
                  className={INPUT}
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label htmlFor="message" className={LABEL}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                maxLength={5000}
                placeholder="Tell me about your project or idea..."
                className={`${INPUT} resize-none`}
              />
              <p className="mt-1 text-right text-xs text-[var(--text-color)]/40">
                {formData.message.length}/5000
              </p>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--secondary-color)]/60 bg-[var(--secondary-color)]/10 px-6 py-3 text-[var(--secondary-color)] transition-colors hover:bg-[var(--secondary-color)]/20 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
              style={MONO}
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? "Sending..." : "Send message"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}