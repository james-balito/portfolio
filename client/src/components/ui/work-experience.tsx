// components/work-experience.tsx
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPinned } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function WorkExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const experienceRefs = useRef<HTMLDivElement[]>([]);

  const workExperiences = [
    {
      id: 1,
      position: "Front-end Developer Intern",
      company: "Warlen Industrial Sales Corporation",
      period: "Feb - May 2026",
      location: "Bacolod City, Philippines",
      description:
        "Contributed as a front-end developer to design, build, and optimize an internal Payroll Management System.",
      highlights: [
        "Architecture: Refactored fragmented attendance views into a unified, multi-tab React module to optimize navigation.",
        "UX Optimization: Enhanced system architecture and polished responsive multi-role dashboards to deliver a smooth, uniform user experience.",
        "Feature Engineering: Developed custom print features for individual employee payroll receipts and high-level summary payroll reports.",
        "Implementation: Translated high-fidelity wireframes into static Inertia.js modules to bridge frontend views with backend endpoints.",
        "Collaboration: Partnered with backend developers and designers to align UI components with database logic requirements.",
      ],
      technologies: ["Laravel", "React.js", "TailwindCSS", "Inertia.js"],
    },
  ];

  useGSAP((_, contextSafe) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!contextSafe) return;

    gsap.set(titleRef.current, { autoAlpha: 0, y: 20 });
    gsap.set(circleRef.current, { autoAlpha: 0, scale: 0.8 });
    gsap.set(lineRef.current, {
      scaleY: 0,
      autoAlpha: 0,
      transformOrigin: "top center",
    });

    const cardContents = experienceRefs.current
      .map((element) => element?.querySelector<HTMLElement>(".card-content"))
      .filter((element): element is HTMLElement => element !== null);
    gsap.set(cardContents, { autoAlpha: 0, y: 18, scale: 0.98 });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 10%",
          toggleActions: "play none none reverse",
        },
      })
      .to(titleRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      })
      .to(
        lineRef.current,
        { scaleY: 1, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
        "-=0.2",
      )
      .to(
        circleRef.current,
        { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(1.5)" },
        "-=0.15",
      );

    gsap.to(circleRef.current, {
      top: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 50%",
        end: "bottom 10%",
        scrub: 0.2,
      },
    });

    const revealCard = contextSafe((cardContent: HTMLElement) => {
      gsap.to(cardContent, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
    const hideCard = contextSafe((cardContent: HTMLElement) => {
      gsap.to(cardContent, {
        autoAlpha: 0,
        y: 18,
        scale: 0.98,
        duration: 0.3,
        ease: "power2.in",
        overwrite: "auto",
      });
    });

    experienceRefs.current.forEach((element) => {
      const cardContent =
        element?.querySelector<HTMLElement>(".card-content");
      if (!element || !cardContent) return;

      ScrollTrigger.create({
        trigger: element,
        start: "top 85%",
        onEnter: () => revealCard(cardContent),
        onLeaveBack: () => hideCard(cardContent),
      });
    });
  }, { scope: sectionRef, dependencies: [] });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 overflow-hidden w-full text-slate-100 flex flex-col items-center"
    >
      {/* Background grid
      <div className="absolute inset-0 grid grid-cols-6 md:grid-cols-12 pointer-events-none opacity-[0.03] border-x border-slate-500">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-slate-500 h-full" />
        ))}
      </div> */}

      <div className="max-w-5xl w-full px-6 z-10">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="section-title text-center mb-24 text-[var(--text-color)]"
        >
          Professional Experience
        </h2>

        {/* Timeline wrapper */}
        <div className="relative w-full">
          {/* Center guide rail */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 transform md:-translate-x-1/2 w-0.5 pointer-events-none">
            {/* Track line */}
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-blue-500/50 via-indigo-500/50 to-transparent"
            />

            {/* Scrub dot */}
            <div
              ref={circleRef}
              className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-blue-500 rounded-full z-30"
              style={{
                top: "0%",
                boxShadow: "0 0 15px #3b82f6, 0 0 30px #3b82f6",
              }}
            >
              <div className="absolute inset-1 bg-white rounded-full" />
            </div>
          </div>

          {/* Cards */}
          <div ref={containerRef} className="relative w-full space-y-20">
            {workExperiences.map((experience, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={experience.id}
                  ref={(el) => {
                    if (el) experienceRefs.current[index] = el;
                  }}
                  className={`relative flex flex-col md:flex-row items-start w-full ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/*
                   * Connector elements — these are the visual bridge between
                   * the center rail and the card. They are required targets for
                   * the dot-triggered fade, so they MUST be in the DOM.
                   *
                   * connector-line: horizontal rule from the rail to the card
                   * connector-dot:  small circle sitting on the rail at card level
                   */}

                  {/* Card layout block */}
                  <div
                    className={`w-full md:w-[calc(50%-2.5rem)] pl-5 md:pl-0`}
                  >
                    {/* Card */}
                    <div className="card-content bg-[#111827]/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-md hover:border-blue-500/50 transition-colors duration-300 shadow-xl">
                      {/* Header row */}
                      <div className="flex flex-row justify-between gap-2">
                        <h3
                          className="card-title text-white"
                        >
                          {experience.position}
                        </h3>
                        <span className="text-xs sm:text-sm text-slate-400 py-2 self-start shrink-0">
                          {experience.period}
                        </span>
                      </div>

                      <h4
                        className="mb-1 text-sm font-medium tracking-wide text-blue-400 sm:text-sm md:text-base"
                        style={{ fontFamily: "var(--Inter)" }}
                      >
                        {experience.company}
                      </h4>

                      <div className="mb-4 flex items-center gap-1.5 text-sm text-slate-400 md:text-base">
                        <MapPinned className="h-3.5 w-3.5 text-slate-500" />
                        <span>{experience.location}</span>
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-slate-300 md:text-base">
                        {experience.description}
                      </p>

                      {experience.highlights && (
                        <ul className="mb-5 list-inside list-disc space-y-2 pl-1 text-sm text-slate-400 md:text-base">
                          {experience.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className="leading-relaxed">
                              <span className="text-slate-300 font-normal">
                                {highlight.split(":")[0]}:
                              </span>
                              {highlight.split(":").slice(1).join(":")}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {experience.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-[var(--secondary-color)] sm:text-xs xl:text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
