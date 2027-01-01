"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const EMAIL = "jamesbalito@gmail.com";
const SANS = { fontFamily: "var(--Poppins)" };

const PROFILES = [
  { label: "GitHub", handle: "james-balito", href: "https://github.com/james-balito", Icon: FaGithub },
  { label: "LinkedIn", handle: "in/jamesbalito", href: "https://www.linkedin.com/in/jamesbalito/", Icon: FaLinkedin },
];

const BUTTON =
  "min-h-10 rounded-lg px-4 py-2.5 text-center text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--secondary-color)] sm:min-h-11 sm:px-4 sm:py-3 md:min-h-12 md:px-5 lg:px-5 xl:px-6 xl:py-3.5 xl:text-base";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <section id="contact" className="w-full px-4 py-20 sm:py-28">
      <div className="mx-auto flex max-w-lg flex-col gap-10 text-[var(--text-color)]">
        <div className="text-center">
          <h1 className="section-title mb-4" style={SANS}>
            Connect with Me
          </h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed opacity-70 md:text-base" style={SANS}>
            Have a project in mind, or an opportunity to collaborate? Send me an
            email or find me online.
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-[var(--border-color)] p-6 sm:p-8" style={SANS}>
          <p className="text-xs opacity-60">Email</p>
          <p className="mt-1 break-all text-base sm:text-base md:text-lg lg:text-lg xl:text-lg">{EMAIL}</p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${EMAIL}`}
              className={`${BUTTON} flex items-center justify-center gap-2 border border-[var(--secondary-color)] bg-[var(--secondary-color)]/10 text-[var(--secondary-color)] hover:bg-[var(--secondary-color)]/20`}
            >
              <HiOutlineMail className="h-5 w-5" aria-hidden="true" />
              Write an email
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className={`${BUTTON} cursor-pointer border border-[var(--border-color)] hover:border-[var(--secondary-color)]`}
            >
              {status === "copied" ? "Copied" : status === "failed" ? "Couldn’t copy" : "Copy address"}
            </button>
          </div>

          <ul className="mt-6 divide-y divide-[var(--border-color)] border-t border-[var(--border-color)]">
            {PROFILES.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-4 text-sm transition-colors hover:text-[var(--secondary-color)] md:text-base"
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {label}
                  <span className="ml-auto min-w-0 truncate opacity-60">{handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}