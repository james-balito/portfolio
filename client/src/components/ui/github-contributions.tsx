"use client";

import { useEffect, useRef, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { FaGithub } from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const USERNAME = "james-balito";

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

export default function GitHubContributions() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [calendarRef, width] = useElementWidth<HTMLDivElement>();
  const isDark = useIsDark();
  const [allTime, setAllTime] = useState<number | null>(null);

  const WEEKS = 53;
  const blockMargin = width < 900 ? 2 : 3;
  const blockSize = Math.max(
    4, // was 4
    Math.min(20, (width + blockMargin) / WEEKS - blockMargin),
  );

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

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://github-contributions-api.jogruber.de/v4/james-balito?y=last`,
      {
        signal: controller.signal,
      },
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json();
      })
      .then((data: { total: { lastYear: number } }) =>
        setAllTime(data.total.lastYear),
      )
      .catch(() => {}); // on failure, the total stays hidden

    return () => controller.abort();
  }, []);

  return (
    <section
      id="github"
      className="flex w-full flex-col items-center justify-center py-4 sm:py-8 md:py-12 xl:py-20"
    >
      {/* 👇 Reduced outer padding and max-width for mobile safety */}
      <div className="w-full min-w-0 px-2 sm:px-4">
        <div
          ref={cardRef}
          className="rounded-2xl border border-[var(--border-color)] bg-white p-2 shadow-lg transition-colors duration-300 dark:bg-gray-900 sm:p-4 lg:p-6 overflow-hidden"
        >
          <h2
            className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-900 dark:text-white sm:text-base lg:text-lg"
            style={{ fontFamily: "var(--Instrument-Serif), serif" }}
          >
            <FaGithub aria-hidden="true" />
            GitHub Contributions
            <a
              href="https://github.com/james-balito"
              className={
                "text-white/50 hover:text-white transition-all duration-300 ease-in-out ml-auto"
              }
            >
              @james-balito
            </a>
          </h2>

          <div
            ref={calendarRef}
            className="w-full min-w-0 overflow-x-auto [contain:inline-size] text-gray-600 dark:text-gray-300"
            style={{ fontFamily: "var(--Instrument-Serif), serif" }}
          >
            {width > 0 && (
              <GitHubCalendar
                username={USERNAME}
                year={new Date().getFullYear()}
                showTotalCount={false}
                showColorLegend={false}
                showMonthLabels={false}
                blockSize={blockSize}
                blockMargin={blockMargin}
                blockRadius={width < 640 ? 1 : 2}
                fontSize={width < 640 ? 9 : width < 900 ? 12 : 14}
                colorScheme={isDark ? "light" : "dark"}
              />
            )}
            {allTime !== null && (
              <p className="mt-2 text-left text-xs xl:text-lg text-gray-600 dark:text-gray-300">
                {allTime.toLocaleString()} contributions in the last year
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
