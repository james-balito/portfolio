import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface Props {
  certificate: { img: string; title: string; link: string };
  /**
   * Called AFTER the close animation has finished.
   * The parent removes the modal from the page here (never earlier).
   */
  onClosed: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. SCROLL LOCK
// ─────────────────────────────────────────────────────────────────────────────
// While the modal is mounted the page behind it must not scroll.
//  - `overflow: hidden` on <html> AND <body> (browsers differ on which one
//    owns the page scroll, so we set both).
//  - Hiding the scrollbar makes the page 15–17px wider, which makes the
//    content jump sideways. We measure the scrollbar first and add the same
//    amount as padding to compensate.
//  - We remember the old values and put them back, instead of writing
//    'unset', so we never break styles that were already there.
//  - The lock is released in the effect's cleanup, which runs when the modal
//    is UNMOUNTED, so the page stays locked during the closing animation too.
function useLockBodyScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previous = {
      html: html.style.overflow,
      body: body.style.overflow,
      padding: body.style.paddingRight,
    };

    const scrollbarWidth = window.innerWidth - html.clientWidth; // 0 on phones
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      html.style.overflow = previous.html;
      body.style.overflow = previous.body;
      body.style.paddingRight = previous.padding;
    };
  }, []);
}

// Users who asked their OS for less motion get instant open/close
const motionSpeed = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? 0 : 1;

// ─────────────────────────────────────────────────────────────────────────────
// 2. THE MODAL
// ─────────────────────────────────────────────────────────────────────────────
export default function CertificateModal({ certificate, onClosed }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openTimeline = useRef<gsap.core.Timeline | null>(null);
  const isClosing = useRef(false);

  useLockBodyScroll();

  // ── OPEN ANIMATION ───────────────────────────────────────────────────────
  // useGSAP runs in a layout effect: after React adds the modal to the DOM
  // but BEFORE the browser paints. fromTo() sets the starting values (invisible)
  // immediately, so the user never sees one frame of the finished modal
  // (that flash is what you get from a normal useEffect).
  //
  // useGSAP also creates a gsap "context": every tween created inside it is
  // tracked, and killed/reverted automatically when the component unmounts.
  const { contextSafe } = useGSAP(
    () => {
      const speed = motionSpeed();

      openTimeline.current = gsap
        .timeline()
        // 1) the dark backdrop fades in
        .fromTo(
          overlayRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.3 * speed, ease: "power2.out" },
        )
        // 2) the panel pops in. "<0.05" = start 0.05s after the PREVIOUS
        //    tween started, so the two overlap and feel like one motion.
        .fromTo(
          panelRef.current,
          { autoAlpha: 0, scale: 0.92, y: 24 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.45 * speed,
            ease: "back.out(1.4)", // slight overshoot = playful settle
          },
          "<0.05",
        );
    },
    { scope: overlayRef, dependencies: [] }, // run once, when the modal mounts
  );

  // ── CLOSE ANIMATION ──────────────────────────────────────────────────────
  // React would remove the modal the instant state becomes null, so there
  // would be nothing left to animate. Instead we animate FIRST and only call
  // onClosed() (which clears the state) when the animation is finished.
  //
  // contextSafe() wraps functions that run later (clicks, key presses) so the
  // tweens they create still belong to the context above.
  const close = contextSafe(() => {
    // Backdrop click, X button and Escape can all fire together: close once.
    if (isClosing.current) return;
    isClosing.current = true;

    // If the user closes while the open animation is still running, stop it,
    // so the two animations don't fight over the same properties.
    openTimeline.current?.kill();

    const speed = motionSpeed();

    gsap
      .timeline({ onComplete: onClosed })
      .to(panelRef.current, {
        autoAlpha: 0,
        scale: 0.94,
        y: 16,
        duration: 0.25 * speed,
        ease: "power2.in", // exits start slow and speed up: they feel "snappy"
      })
      .to(
        overlayRef.current,
        { autoAlpha: 0, duration: 0.25 * speed, ease: "power2.in" },
        "<0.05",
      );
  });

  // Event listeners are set up once, so keep the latest `close` in a ref
  const closeRef = useRef(close);
  closeRef.current = close;

  // Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Focus: move it into the modal, and give it back when the modal closes
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      data-lenis-prevent // smooth-scroll libraries (Lenis) leave this alone
      onClick={close}
      className="fixed inset-0 z-[9999] flex items-center justify-center overscroll-contain bg-black/90 p-4 backdrop-blur-sm md:p-10"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={close}
        aria-label="Close certificate"
        className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-2 text-white/70 transition-colors hover:bg-white/20 hover:text-white md:right-8 md:top-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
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

      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()} // clicks on the image don't close
        className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col items-center"
      >
        <img
          src={certificate.img}
          alt={certificate.title}
          className="max-h-[65dvh] max-w-full rounded-lg object-contain shadow-2xl"
        />

        <div className="mt-6 text-center">
          <h3 className="mb-2 text-lg font-semibold text-white md:text-xl">
            {certificate.title}
          </h3>
          <a
            href={certificate.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-[var(--secondary-color)] transition-colors hover:bg-white/10 hover:text-white"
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
    </div>
  );
}