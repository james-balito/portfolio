import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motionSpeed, useLockBodyScroll } from "../utils/modal-utils";

export interface ProjectDetails {
  name: string;
  description: string;
  roles: { name: string }[];
  techStack: { name: string }[];
  images: { src: string; alt: string }[];
  link: string;
}

interface Props {
  project: ProjectDetails;
  anchorRef?: { current: HTMLElement | null };
  onClosed: () => void;
}

type Box = { top: number; left: number; width: number; height: number };

function getVisibleBox(el: HTMLElement | null): Box | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;

  const top = Math.max(rect.top, 0);
  const left = Math.max(rect.left, 0);
  return {
    top,
    left,
    width: Math.max(Math.min(rect.right, vw) - left, 0),
    height: Math.max(Math.min(rect.bottom, vh) - top, 0),
  };
}

export default function ProjectModal({ project, anchorRef, onClosed }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openTimeline = useRef<gsap.core.Timeline | null>(null);
  const isClosing = useRef(false);

  useLockBodyScroll();

  const [box, setBox] = useState<Box | null>(null);
  useLayoutEffect(() => {
    if (!anchorRef) return;
    const update = () => setBox(getVisibleBox(anchorRef.current));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [anchorRef]);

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
          { autoAlpha: 0, y: 50, scale: 0.95 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.4 * speed,
            ease: "back.out(1.5)",
          },
          "<0.05",
        );
    },
    { scope: overlayRef, dependencies: [] },
  );

  const closeRef = useRef<() => void>(() => {});
  const close = () => closeRef.current();

  useEffect(() => {
    closeRef.current = contextSafe(() => {
      if (isClosing.current) return;
      isClosing.current = true;

      openTimeline.current?.kill();

      const speed = motionSpeed();
      gsap
        .timeline({ onComplete: onClosed })
        .to(panelRef.current, {
          autoAlpha: 0,
          y: 50,
          scale: 0.95,
          duration: 0.25 * speed,
          ease: "power2.in",
        })
        .to(
          overlayRef.current,
          { autoAlpha: 0, duration: 0.25 * speed, ease: "power2.in" },
          "<0.05",
        );
    });

    return () => {
      closeRef.current = () => {};
    };
  }, [contextSafe, onClosed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  return createPortal(
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      data-lenis-prevent
      onClick={close}
      style={box ?? undefined}
      // 👈 Slightly reduced the outer padding to make the modal feel larger relative to the screen
      className={`invisible fixed z-[9999] flex items-center justify-center bg-black/80 p-3 opacity-0 backdrop-blur-md sm:p-4 md:p-6 ${ 
        box ? "" : "inset-0"
      }`}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        // 👈 Reduced max-w slightly (from 4xl to 3xl) so it doesn't feel too stretched out
        className="relative flex max-h-[80vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0f172a] opacity-0 shadow-2xl sm:max-w-2xl sm:rounded-3xl md:max-w-3xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-20 rounded-full bg-slate-800/80 p-1.5 text-slate-300 backdrop-blur-sm transition-colors hover:bg-slate-700 hover:text-white md:right-4 md:top-4 md:p-2"
        >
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
            className="md:h-5 md:w-5"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto overscroll-contain" data-lenis-prevent>
          {/* 👈 Image height reduced from h-48/h-56 to h-40/h-48 */}
          <div className="relative flex h-40 w-full items-center justify-center overflow-hidden bg-black sm:h-48 md:aspect-video md:h-auto">
            <img
              src={project.images[0].src}
              alt={project.images[0].alt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* 👈 Content padding reduced from p-6 to p-5, and md:p-10 to md:p-6 */}
          <div className="p-5 sm:p-6 md:p-8">
            {/* 👈 Title sizes reduced */}
            <h2
              className="card-title mb-3 text-white"
            >
              {project.name}
            </h2>

            <div className="mb-4 flex flex-wrap gap-1.5 md:mb-5 md:gap-2">
              {project.roles.map((role) => (
                <span
                  key={role.name}
                  className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-400 sm:px-2.5 md:py-1"
                >
                  {role.name}
                </span>
              ))}
            </div>

            {/* 👈 Paragraph text reduced from text-base to text-sm */}
            <p className="mb-5 text-sm leading-relaxed text-slate-300 sm:text-sm md:mb-6 md:text-base lg:text-base xl:text-base">
              {project.description}
            </p>

            <h3 className="mb-2 text-sm font-semibold text-white md:text-base">
              Technologies Used
            </h3>
            <div className="mb-5 flex flex-wrap gap-1.5 md:mb-6 md:gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300 sm:px-2.5 md:py-1"
                >
                  {tech.name}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 sm:min-h-11 sm:w-auto sm:px-5 sm:py-3 md:px-6 lg:px-6 xl:min-h-12 xl:px-7 xl:py-3.5 xl:text-base"
              >
                View Live Project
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
                  className="md:h-[16px] md:w-[16px]"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}