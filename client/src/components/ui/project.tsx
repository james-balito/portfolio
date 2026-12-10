import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import invpos from "../../assets/images/projects/hardware-invpos.png";
import payroll from "../../assets/images/projects/payrollms.png";
import vet from "../../assets/images/projects/wvappss.png";
import nailsbms from "../../assets/images/projects/nailsbms.png";

interface ProjectImage {
  src: string;
  alt: string;
}

interface Role {
  name: string;
}

interface TechStack {
  name: string;
}

interface Project {
  id: number;
  name: string;
  description: string;
  roles: Role[];
  techStack: TechStack[];
  images: ProjectImage[];
  link: string;
}

const MAX_TECHSTACK = 3;

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = [
    {
      id: 1,
      name: "Nails Studio Booking Management System",
      description:
        "A custom-built, full-stack booking system designed specifically for my girlfriend's nail business, featuring real-time appointment scheduling, client profiles, and a seamless user experience.",
      roles: [{ name: "Full-Stack Developer" }],
      techStack: [
        { name: "TypeScript" },
        { name: "React" },
        { name: "TailwindCSS" },
        { name: "Supabase" },
        { name: "PostgreSQL" },
      ],
      images: [{ src: nailsbms, alt: "Project 3 - Nails App" }],
      link: "https://glossxclaw.vercel.app/",
    },
    {
      id: 2,
      name: "Payroll Management System",
      description:
        "A system that allows a company to import data from biometric attendance devices and automate excel sheets converting it to generate payrolls to each employees. Managing employee payrolls, deductions, and incentives and can print payroll reports.",
      roles: [{ name: "Front-End Developer" }],
      techStack: [
        { name: "Laravel" },
        { name: "React" },
        { name: "TailwindCSS" },
      ],
      images: [{ src: payroll, alt: "Project 1 - Image 1" }],
      link: "",
    },
    {
      id: 3,
      name: "Web-Based Veterinary Appointments & Pet Product Shopping System",
      description:
        "A Capstone Project System that allows users to book veterinary appointments and shop for pet products. This capstone project also published internationally by the ijcsmc in May 2026.",
      roles: [{ name: "System Analyst" }, { name: "Front-End Developer" }],
      techStack: [
        { name: "Laravel" },
        { name: "Livewire" },
        { name: "Vue.js" },
      ],
      images: [
        { src: vet, alt: "Project 2 - Veterinary App" },
        { src: vet, alt: "Project 2 - Image 2" },
      ],
      link: "",
    },
    {
      id: 4,
      name: "Hardware Inventory & Point of Sales System",
      description:
        "System designed for the small business owners customized in hardware business that can generate sales, tracks sales and inventories and real-time.",
      roles: [{ name: "Full-Stack Developer" }],
      techStack: [
        { name: "Laravel" },
        { name: "TailwindCSS" },
        { name: "HTML" },
        { name: "React" },
        { name: "Inertia" },
        { name: "TypeScript" },
      ],
      images: [{ src: invpos, alt: "Project 4 - Hardware POS" }],
      link: "",
    },
  ];

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // ── 1. Animate the Title ─────────────────────────────────────────────
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%", // Trigger when title is 85% down the viewport
          toggleActions: "play none none none",
        },
      },
    );

    // ── 2. Batch Stagger the Cards ───────────────────────────────────────
    // We select all the project cards inside the grid
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");

    // Set initial state
    gsap.set(cards, { opacity: 0, y: 50, scale: 0.95 });

    // Create a batch trigger
    ScrollTrigger.batch(cards, {
      start: "top 85%", // When the top of a card hits 85% of the viewport
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15, // 👈 The stagger effect: 0.15s delay between each card
          ease: "power2.out",
          overwrite: true, // Prevents overlapping animations if scrolling fast
        }),
      onLeaveBack: (batch) =>
        gsap.to(batch, {
          opacity: 0,
          y: 50,
          scale: 0.95,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.in",
          overwrite: true,
        }),
    });

    // Refresh ScrollTrigger to ensure accurate calculations
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="flex flex-col items-center justify-center py-15"
      >
        <h1
          ref={titleRef}
          className="text-3xl mt-10 mb-20 xl:mb-30"
          style={{
            fontFamily: "var(--Instrument-Serif)",
            fontStyle: "italic",
            fontWeight: "normal",
          }}
        >
          Projects
        </h1>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-4 md:mx-10 lg:mx-20 xl:mx-20 w-full"
        >
          {projects.map((project) => (
            <a
              href={project.link}
              key={project.id}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
              // 👈 Removed the refs array, added the "project-card" class for GSAP to target
              className="project-card cursor-pointer block"
              aria-label={`View ${project.name} details`}
            >
              <div className="project border border-[var(--border-color)] rounded-2xl shadow-md overflow-hidden group cursor-pointer transition-shadow duration-300 hover:shadow-lg h-full flex flex-col">
                <div className="overflow-hidden rounded-t-2xl aspect-video">
                  <img
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col border-t-[var(--border-color)] p-5 bg-white dark:bg-[var(--bg-color)] flex-grow">
                  <h2
                    className="font-500 text-lg xl:text-xl text-[var(--text-color)] text-center -mt-2 mb-2"
                    style={{ fontFamily: "var(--Instrument-Serif)" }}
                  >
                    {project.name}
                  </h2>
                  <div>
                    <span className="text-xs font-semibold text-slate-500">
                      Role: &nbsp;
                    </span>
                    {project.roles.map((role, i) => (
                      <span
                        key={i}
                        className="text-xs text-[var(--text-color)]/80 mr-2 border border-[var(--border-color)] bg-[var(--secondary-color)]/20 rounded-xl px-2 py-1"
                      >
                        {role.name}
                      </span>
                    ))}
                  </div>
                  <p
                    className="text-sm xl:text-sm font-light text-[var(--text-color)]/80 text-center my-2"
                    style={{
                      fontFamily: "var(--Inter)",
                      fontWeight: 300,
                    }}
                  >
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <span className="text-xs font-semibold text-slate-500">
                      Tech Stack:
                    </span>

                    {/* 👈 1. Add a flex container so the tags wrap nicely */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {/* 👈 2. Map through ALL tech stacks ONCE */}
                      {project.techStack.map((techstack, i) => {
                        // 👈 3. Check if this specific tag is beyond the limit
                        const isExtra = i >= MAX_TECHSTACK;

                        return (
                          <span
                            key={i}
                            className={`
            text-xs text-[var(--text-color)]/80 border border-[var(--border-color)] bg-[var(--secondary-color)]/20 rounded-xl px-2 py-1
            ${isExtra ? "hidden md:inline-block" : "inline-block"} 
          `}
                          >
                            {techstack.name}
                          </span>
                        );
                      })}

                      {/* 👈 4. Show the "+X more" badge ONLY on mobile (hidden on md and up) */}
                      {project.techStack.length > MAX_TECHSTACK && (
                        <span className="text-xs text-gray-400 bg-white/5 border border-transparent rounded-xl px-2 py-1 inline-block md:hidden">
                          +{project.techStack.length - MAX_TECHSTACK} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
