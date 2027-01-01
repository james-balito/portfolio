import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GitHubContributions from "./github-contributions";
import myimage from "../../assets/images/about/aboutme.webp";
import { techIcons } from "../../data/tech-stack";

// ✅ Tech stack data
interface TechStack {
  id: number;
  label: string;
  img: string;
  category:
    | "frontend"
    | "backend"
    | "database"
    | "devops"
    | "tools"
    | "ai-tools";
}
const techStacks: TechStack[] = [
  // Frontend
  { id: 1, img: techIcons["react"], label: "React", category: "frontend" },
  {
    id: 2,
    img: techIcons["typescript"],
    label: "TypeScript",
    category: "frontend",
  },
  {
    id: 3,
    img: techIcons["tailwindcss"],
    label: "Tailwind",
    category: "frontend",
  },
  {
    id: 4,
    img: techIcons["bootstrap"],
    label: "Bootstrap",
    category: "frontend",
  },
  { id: 5, img: techIcons["gsap"], label: "GSAP", category: "frontend" },
  { id: 6, img: techIcons["html"], label: "HTML5", category: "frontend" },
  { id: 7, img: techIcons["css"], label: "CSS3", category: "frontend" },
  {
    id: 8,
    img: techIcons["javascript"],
    label: "JavaScript",
    category: "frontend",
  },
  {
    id: 9,
    img: techIcons["alpinejs"],
    label: "AlpineJS",
    category: "frontend",
  },

  // Backend
  { id: 10, img: techIcons["laravel"], label: "Laravel", category: "backend" },
  { id: 11, img: techIcons["php"], label: "PHP", category: "backend" },
  {
    id: 12,
    img: techIcons["supabase"],
    label: "Supabase",
    category: "backend",
  },
  { id: 13, img: techIcons["nodejs"], label: "Node.js", category: "backend" },

  // Database
  { id: 14, img: techIcons["mysql"], label: "MySQL", category: "database" },
  {
    id: 15,
    img: techIcons["postgresql"],
    label: "PostgreSQL",
    category: "database",
  },

  // DevOps
  { id: 16, img: techIcons["git"], label: "Git", category: "devops" },
  { id: 17, img: techIcons["github"], label: "GitHub", category: "devops" },

  // Tools
  { id: 18, img: techIcons["vsc"], label: "VS Code", category: "tools" },
  { id: 19, img: techIcons["figma"], label: "Figma", category: "tools" },

  // AI Tools
  { id: 20, img: techIcons["claude"], label: "Claude", category: "ai-tools" },
  {
    id: 21,
    img: techIcons["deepseek"],
    label: "DeepSeek",
    category: "ai-tools",
  },
  { id: 22, img: techIcons["gemini"], label: "Gemini", category: "ai-tools" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const aboutheaderRef = useRef<HTMLHeadingElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const techSectionRef = useRef<HTMLDivElement>(null);
  const techBadgesRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const initialAnimationPlayed = useRef(false);

  gsap.registerPlugin(ScrollTrigger);

  // ========== 1. ABOUT SECTION ANIMATION ==========
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wordElements = paragraphRef.current?.querySelectorAll(".word-inner"); // 👈 Target the inner span

    // Set initial states for everything EXCEPT the paragraph words
    gsap.set([aboutheaderRef.current, imgRef.current], { opacity: 0, y: 30 });
    gsap.set(headerRef.current, { opacity: 0, x: -30 });
    gsap.set(captionRef.current, { opacity: 0, y: 20 });

    // Create timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none none",
      },
    });

    // Animate Header
    if (aboutheaderRef.current) {
      tl.to(aboutheaderRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      });
    }

    // Animate Image
    if (imgRef.current) {
      tl.to(
        imgRef.current,
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.3",
      );
    }

    // Animate Name Header
    if (headerRef.current) {
      tl.to(
        headerRef.current,
        { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.5",
      );
    }

    if (captionRef.current) {
      tl.to(
        captionRef.current,
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.25",
      );
    }

    // 👈 NEW: Stunning Text Highlight Animation
    if (wordElements && wordElements.length > 0) {
      // 1. Set initial state: transparent text, no highlight
      gsap.set(wordElements, {
        color: "rgba(255, 255, 255, 0.2)", // Dim the text
        backgroundRepeat: "no-repeat",
        backgroundSize: "0% 100%", // Start with 0% width
        backgroundPosition: "left center",
        display: "inline-block", // Required for backgroundSize to work
      });

      // 2. Create a separate ScrollTrigger for the highlight scrub
      gsap.to(wordElements, {
        backgroundSize: "100% 100%", // Expand the highlight to full width
        color: "#ffffff", // Make the text white as it highlights
        stagger: 0.1, // Delay between each word
        ease: "none",
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 95%", // Start highlighting when paragraph is 85% down the screen
          end: "bottom 40%", // Finish highlighting when paragraph is 40% down
          scrub: 1, // Smooth scrub (1 = 1 second catch-up)
          // markers: true, // Uncomment to test
        },
      });
    }
  }, []);

  // ========== 2. TECH SECTION SCROLL ANIMATION ==========
  useGSAP(
    (_, contextSafe) => {
      if (!techSectionRef.current) return;
      if (!contextSafe) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        initialAnimationPlayed.current = true;
        return;
      }

      const techHeader = techSectionRef.current.querySelector("h2");
      const filterButtons =
        techSectionRef.current.querySelectorAll(".filter-btn");
      const initialTechBadges =
        techBadgesRef.current?.querySelectorAll(".tech-badge");
      if (techHeader) gsap.set(techHeader, { autoAlpha: 0, y: 18 });
      if (filterButtons.length) {
        gsap.set(filterButtons, { autoAlpha: 0, y: 10, scale: 0.97 });
      }
      if (initialTechBadges?.length) {
        gsap.set(initialTechBadges, {
          autoAlpha: 0,
          y: 14,
          scale: 0.92,
          rotation: -2,
        });
      }

      const animateTechSection = contextSafe(() => {
        const techHeader = techSectionRef.current?.querySelector("h2");
        const filterButtons =
          techSectionRef.current?.querySelectorAll(".filter-btn");
        const techBadges =
          techBadgesRef.current?.querySelectorAll(".tech-badge");

        const techTl = gsap.timeline({
          onComplete: () => {
            initialAnimationPlayed.current = true;
          },
        });

        if (techHeader) {
          techTl.to(
            techHeader,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
            },
          );
        }

        if (filterButtons?.length) {
          techTl.to(
            filterButtons,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "back.out(1.4)",
              stagger: 0.04,
            },
            "-=0.18",
          );
        }

        if (techBadges?.length) {
          techTl.fromTo(
            techBadges,
            { autoAlpha: 0, y: 10 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: 0,
              duration: 0.4,
              ease: "back.out(1.5)",
              stagger: 0.035,
            },
            "-=0.12",
          );
        }
      });

      ScrollTrigger.create({
        trigger: techSectionRef.current,
        start: "top 80%",
        once: true,
        onEnter: animateTechSection,
      });
    },
    { scope: techSectionRef },
  );

  // ========== 3. FILTER CHANGE ANIMATION ==========
  useEffect(() => {
    if (!techBadgesRef.current || !initialAnimationPlayed.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Get fresh NodeList after filter change
    const techBadges = techBadgesRef.current.querySelectorAll(".tech-badge");

    if (techBadges && techBadges.length > 0) {
      // Kill any existing animations
      gsap.killTweensOf(techBadges);

      // Animate badges with stagger
      gsap.fromTo(
        techBadges,
        {
          opacity: 0,
          y: 8,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out",
          stagger: 0.025,
        },
      );
    }
  }, [activeFilter]);

  // ========== HELPER FUNCTIONS ==========

  // Split text into words for animation
  const aboutText = `I specialize in both frontend and backend development, focusing on transforming complex ideas into efficient, scalable digital processes. Guided by a strong foundation in system analysis, I take full ownership of the development process, ensuring a smooth lifecycle to build secure, high-performance web applications from the ground up.`;

  const renderAnimatedText = (text: string) => {
    return text.split(" ").map((word, index) => (
      <span
        key={index}
        className="word inline-block overflow-hidden align-bottom text-sm sm:text-sm md:text-base lg:text-base xl:text-base"
        aria-hidden="true"
      >
        <span className="inline-block word-inner">{word}</span>
        {index < text.split(" ").length - 1 && "\u00A0"}
      </span>
    ));
  };

  // Filter categories
  const categories = [
    { key: "all", label: "All" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "database", label: "Database" },
    { key: "devops", label: "DevOps" },
    { key: "tools", label: "Tools" },
    { key: "ai-tools", label: "AI Tools" },
  ];

  const filteredTechStacks =
    activeFilter === "all"
      ? techStacks
      : techStacks.filter((tech) => tech.category === activeFilter);

  // Count for each category
  const getCount = (category: string) => {
    if (category === "all") return techStacks.length;
    return techStacks.filter((t) => t.category === category).length;
  };

  // ========== RENDER ==========
  return (
    <section ref={sectionRef} id="about" className="overflow-hidden">
      {/* About Me Header */}
      <h1
        className="section-title flex justify-center mt-20 md:mt-30 lg:mt-4 xl:my-25"
        ref={aboutheaderRef}
      >
        About Me
      </h1>

      {/* About Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 mt-10 md:mt-0 lg:mt-0 xl:mt-0">
        <div className={`flex justify-center items-center xl:-ml-30`}>
          <img
            src={myimage}
            alt="James Balito"
            ref={imgRef}
            className={`
                border
                border-white/10
                place-self-center 
                rounded-xl 
                object-cover 
                object-center
                aspect-[3/4]
                w-full max-w-[266px] 
                md:w-full md:max-w-[360px] 
                lg:w-full lg:max-w-[400px] 
                xl:w-[416px]`}
          />
        </div>

        <div className="flex flex-col justify-center items-center">
          <div className={`mt-10 text-center xl:text-left xl:mt-18`}>
            <div ref={headerRef}>
              <div
                className="profile-title mb-2"
              >
                <span>I'm &nbsp;</span>
                <span className="-ml-3">&nbsp;James</span>
                <span className="text-[var(--secondary-color)]">
                  &nbsp;Balito
                </span>
              </div>
            </div>

            {/* Animated paragraph */}
            <div ref={captionRef}>
              <p
                ref={paragraphRef}
                className="description text-sm text-[var(--text-color)] sm:text-sm md:text-base lg:text-base xl:-mb-10 xl:text-base"
                style={{ fontFamily: "var(--Poppins)" }}
              >
                {renderAnimatedText(aboutText)}
              </p>
            </div>

            <div className={`mb-10`}>
              <GitHubContributions />
            </div>
          </div>
        </div>
      </div>

      {/* Technologies & Tools Section */}
      <div ref={techSectionRef} className="xl:my-60 mb-10">
        <h2
          className="section-title flex justify-center mb-10"
        >
          Technologies & Tools
        </h2>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveFilter(category.key)}
              className={`filter-btn relative rounded-full px-3 py-1.5 text-xs transition-all duration-300 sm:px-4 sm:py-2 sm:text-sm md:px-4 lg:px-5 xl:px-5 xl:py-2 ${
                activeFilter === category.key
                  ? "bg-[var(--secondary-color)]/20 text-[var(--secondary-color)] border border-[var(--secondary-color)]/50"
                  : "text-[var(--text-color)]/60 border border-[var(--border-color)] hover:border-[var(--secondary-color)]/30 hover:text-[var(--text-color)]/80"
              }`}
              style={{ fontFamily: "var(--Jetbrains-Mono)" }}
            >
              {category.label}
              <span
                className={`ml-1.5 text-[10px] sm:text-xs xl:text-sm ${
                  activeFilter === category.key
                    ? "text-[var(--secondary-color)]/70"
                    : "text-[var(--text-color)]/40"
                }`}
              >
                {getCount(category.key)}
              </span>
            </button>
          ))}
        </div>

        {/* Tech badges */}
        <div
          ref={techBadgesRef}
          className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
        >
          {filteredTechStacks.map((tech) => (
            <span
              key={tech.id}
              className="tech-badge inline-flex items-center gap-2 rounded-full border border-[var(--secondary-color)]/30 bg-[var(--secondary-color)]/10 px-3 py-1.5 text-xs text-[var(--text-color)] transition-all duration-300 hover:border-[var(--secondary-color)]/50 hover:bg-[var(--secondary-color)]/20 hover:scale-105 cursor-default sm:px-4 sm:py-2 sm:text-sm md:px-4 lg:px-5 xl:px-5"
              style={{ fontFamily: "var(--Jetbrains-Mono)" }}
            >
              <img
                src={tech.img}
                alt={tech.label}
                className="w-4 h-4 object-contain"
              />
              {tech.label}
            </span>
          ))}

          {filteredTechStacks.length === 0 && (
            <p className="text-sm text-[var(--text-color)]/40 py-8">
              No technologies found
            </p>
          )}
        </div>

        {/* Category legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {categories
            .filter((c) => c.key !== "all")
            .map((category) => {
              const count = techStacks.filter(
                (t) => t.category === category.key,
              ).length;
              return (
                <div key={category.key} className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      category.key === "frontend"
                        ? "bg-blue-400"
                        : category.key === "backend"
                          ? "bg-green-400"
                          : category.key === "database"
                            ? "bg-yellow-400"
                            : category.key === "devops"
                              ? "bg-purple-400"
                              : "bg-pink-400"
                    }`}
                  />
                  <span className="text-xs text-[var(--text-color)]/50">
                    {category.label} ({count})
                  </span>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
