"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GitHubCalendar, type Activity } from "react-github-calendar";
import { FaGithub } from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const USERNAME = "james-balito";

// Colors: 5 levels per scheme (level 0 = no contributions).
// Level 0 in dark mode is lighter than the card (gray-900) so empty days still read as a grid.
const THEME = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#1f2937", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

// Width of an element, kept up to date with ResizeObserver
function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(Math.round(el.getBoundingClientRect().width));
    const ro = new ResizeObserver(([entry]) =>
      setWidth(Math.round(entry.contentRect.width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

// Follows Tailwind's class-based dark mode (<html class="dark">).
// If you use darkMode: "media", delete this and drop the colorScheme prop.
function useIsDark() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  return dark;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function GitHubContributions() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [calendarRef, width] = useElementWidth<HTMLDivElement>();
  const isDark = useIsDark();

  // 1) Decide how many months fit comfortably at this width.
  //    Fewer months on small screens = bigger blocks + readable labels.
  const months = width >= 760 ? 12 : width >= 480 ? 9 : 6;
  const blockMargin = width < 480 ? 2 : 4;

  // 2) Size the blocks so that exactly that many weeks fit the container.
  //    (Size to fit instead of scaling the SVG down with CSS.)
  const weeks = Math.ceil(months * 4.35) + 1;
  const blockSize = Math.max(
    8,
    Math.min(14, Math.floor(width / weeks - blockMargin)),
  );

  // 3) Keep only the last `months` months. The library recalculates the
  //    total count from the transformed data.
  const transformData = useCallback(
    (contributions: Activity[]) => {
      const cutoff = new Date();
      cutoff.setMonth(cutoff.getMonth() - months);
      const cutoffStr = cutoff.toISOString().slice(0, 10); // "YYYY-MM-DD"
      return contributions.filter((a) => a.date >= cutoffStr);
    },
    [months],
  );

  // Entrance animation (vertical, so it can't cause horizontal overflow on phones)
  useGSAP(
    () => {
      if (!cardRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        cardRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
    },
    { scope: cardRef },
  );

  return (
    <section
      id="github"
      className="flex flex-col items-center justify-center py-20"
    >
      <div className="w-full max-w-6xl">
        <div
          ref={cardRef}
          className="rounded-2xl border border-[var(--border-color)] bg-white p-4 shadow-lg transition-colors duration-300 dark:bg-gray-900 sm:p-6"
        >
          <h2
            className=" -mt-2 mb-2 flex items-center justify-center gap-2 text-base text-gray-900 dark:text-white sm:text-lg"
            style={{ fontFamily: "var(--Instrument-Serif), serif" }}
          >
            <FaGithub aria-hidden="true" />
            GitHub Contributions
          </h2>

          {/* Measured container. overflow-x-auto is only a safety net;
              the scrollbar is hidden with Tailwind arbitrary properties. */}
          <div
            ref={calendarRef}
            className="min-h-[140px] w-full overflow-x-auto text-gray-600 [-ms-overflow-style:none] [scrollbar-width:none] dark:text-gray-300 [&::-webkit-scrollbar]:hidden"
            style={{ fontFamily: "var(--Instrument-Serif), serif" }}
          >
            {width > 0 && (
              <GitHubCalendar
                username={USERNAME}
                year="last"
                transformData={transformData}
                blockSize={blockSize}
                blockMargin={blockMargin}
                blockRadius={3}
                fontSize={12}
                theme={THEME}
                colorScheme={isDark ? "light" : "dark"}
                labels={{
                  // {{count}} is replaced by the (recalculated) total
                  totalCount: `{{count}} contributions in the last ${months} months`,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}