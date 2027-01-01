import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface Props {
  certificate: { img: string; title: string; link: string };
  /** Called AFTER the close animation finishes; the parent unmounts the modal here. */
  onClosed: () => void;
}

// Lock page scroll while mounted. Releases on unmount, so the page stays
// locked during the closing animation too.
function useLockBodyScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      html: html.style.overflow,
      body: body.style.overflow,
      padding: body.style.paddingRight,
    };

    // Hiding the scrollbar widens the page, so pad by the same amount
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      html.style.overflow = prev.html;
      body.style.overflow = prev.body;
      body.style.paddingRight = prev.padding;
    };
  }, []);
}

// 0 = instant, for users who ask their OS for less motion
const motionSpeed = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? 0 : 1;

export default function CertificateModal({ certificate, onClosed }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openTimeline = useRef<gsap.core.Timeline | null>(null);
  const isClosing = useRef(false);

  useLockBodyScroll();

  // Open animation. useGSAP runs before paint, so there is no flash of the
  // finished modal, and its tweens are cleaned up on unmount.
  const { contextSafe } = useGSAP(
    () => {
      const speed = motionSpeed();
      openTimeline.current = gsap
        .timeline()
        .fromTo(
          overlayRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.3 * speed, ease: "power2.out" },
        )
        .fromTo(
          panelRef.current,
          { autoAlpha: 0, scale: 0.92, y: 24 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.45 * speed, ease: "back.out(1.4)" },
          "<0.05",
        );
    },
    { scope: overlayRef, dependencies: [] },
  );

  const closeRef = useRef<() => void>(() => {});
  const close = () => closeRef.current();

  useEffect(() => {
    // Close: animate first, then tell the parent to unmount.
    closeRef.current = contextSafe(() => {
      if (isClosing.current) return;
      isClosing.current = true;
      openTimeline.current?.kill();

      const speed = motionSpeed();
      gsap
        .timeline({ onComplete: onClosed })
        .to(panelRef.current, {
          autoAlpha: 0,
          scale: 0.94,
          y: 16,
          duration: 0.25 * speed,
          ease: "power2.in",
        })
        .to(overlayRef.current, { autoAlpha: 0, duration: 0.25 * speed, ease: "power2.in" }, "<0.05");
    });

    return () => {
      closeRef.current = () => {};
    };
  }, [contextSafe, onClosed]);

  // Escape closes; Tab stays inside the modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeRef.current();
      if (e.key !== "Tab") return;

      const items = overlayRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Move focus in, and give it back when the modal closes
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previous?.focus();
  }, []);

  // Portal to <body> so no transformed parent can break "fixed" positioning
  return createPortal(
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      data-lenis-prevent
      onClick={close}
      className="fixed inset-0 z-[9999] flex overflow-y-auto overscroll-contain bg-black/80 p-4 backdrop-blur-md md:p-8"
    >
      {/* m-auto centers when there is room and scrolls from the top when not */}
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative m-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--primary-color)] text-[var(--text-color)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-color)] px-5 py-4 md:px-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--secondary-color)]">
              Certificate
            </p>
            <h3
              className="truncate text-sm sm:text-base xl:text-lg"
              style={{ fontFamily: "var(--Instrument-Serif)" }}
            >
              {certificate.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Close certificate"
            className="shrink-0 rounded-full border border-[var(--border-color)] p-1.5 text-[var(--text-color)]/70 transition-colors hover:border-[var(--secondary-color)] hover:text-[var(--secondary-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary-color)] sm:p-2 xl:p-2.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="bg-black/5 p-4 md:p-6 dark:bg-black/30">
          <img
            src={certificate.img}
            alt={certificate.title}
            className="mx-auto max-h-[60dvh] w-auto max-w-full rounded-xl border border-[var(--border-color)] object-contain shadow-lg"
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border-color)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="hidden text-xs text-[var(--text-color)]/50 sm:block md:text-xs lg:text-xs xl:text-sm">
            Press Esc to close
          </p>
          <a
            href={certificate.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[var(--secondary-color)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary-color)] focus-visible:ring-offset-2 sm:min-h-11 sm:px-5 sm:py-3 md:px-6 lg:px-6 xl:min-h-12 xl:px-7 xl:py-3.5 xl:text-base"
          >
            View Publication
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" x2="21" y1="14" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}