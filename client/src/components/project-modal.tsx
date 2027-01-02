import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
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
  const zoomCloseButtonRef = useRef<HTMLButtonElement>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement>(null);

  const openTimeline = useRef<gsap.core.Timeline | null>(null);
  const isClosing = useRef(false);

  useLockBodyScroll();

  const [box, setBox] = useState<Box | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const activeImage = project.images[activeImageIndex];
  const hasMultipleImages = project.images.length > 1;

  const showImage = useCallback((index: number) => {
    const imageCount = project.images.length;
    if (!imageCount) return;
    setActiveImageIndex((index + imageCount) % imageCount);
    setZoomLevel(1);
  }, [project.images.length]);

  const closeZoom = useCallback(() => {
    setIsZoomOpen(false);
    setZoomLevel(1);
    requestAnimationFrame(() => zoomTriggerRef.current?.focus());
  }, []);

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
      if (e.key === "Escape") {
        if (isZoomOpen) {
          closeZoom();
          return;
        }
        closeRef.current();
      }

      if (!hasMultipleImages) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showImage(activeImageIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showImage(activeImageIndex + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeImageIndex,
    closeZoom,
    hasMultipleImages,
    isZoomOpen,
    showImage,
  ]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  useEffect(() => {
    if (isZoomOpen) zoomCloseButtonRef.current?.focus();
  }, [isZoomOpen]);

  return createPortal(
    <>
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={isZoomOpen}
        inert={isZoomOpen}
        aria-label={project.name}
        data-lenis-prevent
        onClick={close}
        style={box ?? undefined}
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
          <div className="relative flex h-40 w-full items-center justify-center overflow-hidden bg-black sm:h-48 md:aspect-video md:h-auto">
            {activeImage && (
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                className="h-full w-full object-cover"
              />
            )}

            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={() => showImage(activeImageIndex - 1)}
                  aria-label="Previous project image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => showImage(activeImageIndex + 1)}
                  aria-label="Next project image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
                <span
                  aria-live="polite"
                  className="absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-xs text-white"
                >
                  {activeImageIndex + 1} / {project.images.length}
                </span>
              </>
            )}

            {activeImage && (
              <button
                ref={zoomTriggerRef}
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label={`Zoom image: ${activeImage.alt}`}
                className="absolute bottom-3 right-3 cursor-zoom-in rounded-full bg-black/65 p-2 text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ZoomIn aria-hidden="true" className="h-5 w-5" />
              </button>
            )}
          </div>

          {hasMultipleImages && (
            <div
              role="group"
              aria-label="Project image selection"
              className="flex gap-2 overflow-x-auto border-b border-slate-700 bg-slate-900/60 px-4 py-3"
            >
              {project.images.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  onClick={() => showImage(index)}
                  aria-label={`Show image ${index + 1}: ${image.alt}`}
                  aria-current={index === activeImageIndex ? "true" : undefined}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    index === activeImageIndex
                      ? "border-blue-400"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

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
      </div>
      {isZoomOpen &&
        activeImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed image: ${activeImage.alt}`}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 p-4 text-white backdrop-blur-sm"
            onClick={closeZoom}
          >
            <button
              ref={zoomCloseButtonRef}
              type="button"
              onClick={closeZoom}
              aria-label="Close image zoom"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span aria-hidden="true" className="block text-xl leading-none">
                &times;
              </span>
            </button>

            <div
              className="flex max-h-full max-w-full flex-col items-center gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[78vh] max-w-[94vw] object-contain transition-transform duration-200"
                style={{ transform: `scale(${zoomLevel})` }}
              />
              <div className="flex items-center gap-3 rounded-full bg-slate-900/90 p-2">
                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((level) => Math.max(1, level - 0.5))
                  }
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  className="rounded-full p-2 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomOut aria-hidden="true" className="h-5 w-5" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-12 text-center text-sm tabular-nums"
                >
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomLevel((level) => Math.min(3, level + 0.5))
                  }
                  disabled={zoomLevel >= 3}
                  aria-label="Zoom in"
                  className="rounded-full p-2 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomIn aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>,
    document.body,
  );
}