import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import invpos from "../../assets/images/projects/hardware-invpos.png";
import payroll from "../../assets/images/projects/payrollms.png";
import payrollLogin from "../../assets/images/projects/payroll.png";
import vet from "../../assets/images/projects/wvappss.png";
import nailsbms from "../../assets/images/projects/nailsbms.png";

// OurStrip Images
import ourstrip from "../../assets/images/projects/ourstrip.png";
import ourstrip2 from "../../assets/images/projects/ourstrip2.png";
import ourstrip3 from "../../assets/images/projects/ourstrip3.png";
import ourstrip4 from "../../assets/images/projects/ourstrip4.png";
import ourstrip5 from "../../assets/images/projects/ourstrip5.png";

import ProjectModal from "../project-modal";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  name: string;
  description: string;
  roles: { name: string }[];
  techStack: { name: string }[];
  images: { src: string; alt: string }[];
  link: string;
}

const MAX_TECHSTACK = 3;

// Static data lives outside the component, so it isn't rebuilt on every render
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
    name: "Photobooth System",
    description:
      "A custom-built, full-stack photobooth system designed for event photography, featuring real-time image preview, solo or duo photo capture, and seamless sharing options for guests.",
    roles: [{ name: "Full-Stack Developer" }],
    techStack: [
      { name: "TypeScript" },
      { name: "Javascript" },
      { name: "CSS" },
    ],
    images: [{ src: ourstrip, alt: "Our Strip Welcome Page" },
      { src: ourstrip2, alt: "Our Strip Photobooth option" },
      { src: ourstrip3, alt: "Our Strip Interface" },
      { src: ourstrip4, alt: "Our Strip Photo and Photostrip Preview" },
      { src: ourstrip5, alt: "Our Strip Custom Photostrip Feature" }
    ],
    link: "https://our-strip.vercel.app/",
  },
  {
    id: 3,
    name: "Payroll Management System",
    description:
      "A system that allows a company to import data from biometric attendance devices and automate excel sheets converting it to generate payrolls to each employees. Managing employee payrolls, deductions, and incentives and can print payroll reports.",
    roles: [{ name: "Front-End Developer" }],
    techStack: [
      { name: "Laravel" },
      { name: "React" },
      { name: "TailwindCSS" },
    ],
    images: [
      { src: payroll, alt: "Payroll system dashboard" },
      { src: payrollLogin, alt: "Payroll system login page" },
    ],
    link: "",
  },
  {
    id: 4,
    name: "Web-Based Veterinary Appointments & Pet Product Shopping System",
    description:
      "A Capstone Project System that allows users to book veterinary appointments and shop for pet products. This capstone project also published internationally by the ijcsmc in May 2026.",
    roles: [{ name: "System Analyst" }, { name: "Front-End Developer" }],
    techStack: [{ name: "Laravel" }, { name: "Livewire" }, { name: "Vue.js" }],
    images: [{ src: vet, alt: "Veterinary appointment system" }],
    link: "",
  },
  {
    id: 5,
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

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The project open in the modal (null = closed)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useGSAP((_, contextSafe) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!contextSafe) return;

    gsap.fromTo(
      titleRef.current,
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      },
    );

    const cards = gsap.utils.toArray<HTMLElement>(
      ".project-card",
      sectionRef.current,
    );
    gsap.set(cards, { autoAlpha: 0, y: 28, scale: 0.97 });

    const revealBatch = contextSafe((batch: Element[]) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
    const hideBatch = contextSafe((batch: Element[]) => {
      gsap.to(batch, {
        autoAlpha: 0,
        y: 20,
        scale: 0.98,
        duration: 0.3,
        stagger: 0.04,
        ease: "power2.in",
        overwrite: "auto",
      });
    });

    ScrollTrigger.batch(cards, {
      start: "top 85%",
      onEnter: revealBatch,
      onLeaveBack: hideBatch,
    });
  }, { scope: sectionRef, dependencies: [] });

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="flex flex-col items-center justify-center py-15"
      >
        <h1
          ref={titleRef}
          className="section-title mt-10 mb-20 xl:mb-30"
        >
          Projects
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-4 md:mx-10 lg:mx-20 xl:mx-20 w-full">
          {projects.map((project) => (
            // A div that behaves like a button: clickable AND reachable with
            // the keyboard (Tab, then Enter or Space).
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`View ${project.name} details`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="project-card cursor-pointer block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary-color)]"
            >
              <div className="project border border-[var(--border-color)] rounded-2xl shadow-md overflow-hidden group transition-shadow duration-300 hover:shadow-lg h-full flex flex-col">
                <div className="overflow-hidden rounded-t-2xl aspect-video">
                  <img
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col border-t-[var(--border-color)] p-5 bg-white dark:bg-[var(--bg-color)] flex-grow">
                  <h2
                    className="card-title text-[var(--text-color)] text-center -mt-2 mb-2"
                  >
                    {project.name}
                  </h2>
                  <div>
                    <span className="text-xs font-semibold text-slate-500">
                      Role: &nbsp;
                    </span>
                    {project.roles.map((role) => (
                      <span
                        key={role.name}
                        className="text-xs text-[var(--text-color)]/80 mr-2 border border-[var(--border-color)] bg-[var(--secondary-color)]/20 rounded-xl px-2 py-1"
                      >
                        {role.name}
                      </span>
                    ))}
                  </div>
                  <p
                    className="my-2 text-center text-xs leading-relaxed font-light text-[var(--text-color)]/80 sm:text-sm md:text-sm lg:text-sm xl:text-sm"
                    style={{ fontFamily: "var(--Inter)", fontWeight: 300 }}
                  >
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <span className="text-xs font-semibold text-slate-500">
                      Tech Stack:
                    </span>

                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.techStack.map((tech, i) => (
                        <span
                          key={tech.name}
                          className={`text-xs text-[var(--text-color)]/80 border border-[var(--border-color)] bg-[var(--secondary-color)]/20 rounded-xl px-2 py-1 ${
                            i >= MAX_TECHSTACK
                              ? "hidden lg:inline-block"
                              : "inline-block"
                          }`}
                        >
                          {tech.name}
                        </span>
                      ))}

                      {project.techStack.length > MAX_TECHSTACK && (
                        <span className="text-xs text-gray-400 bg-white/5 border border-transparent rounded-xl px-2 py-1 inline-block lg:hidden">
                          +{project.techStack.length - MAX_TECHSTACK} more
                        </span>
                      )}
                    </div>
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex min-h-10 w-fit items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 sm:min-h-11 sm:w-auto sm:px-5 sm:py-3 md:px-6 lg:px-6 xl:min-h-12 xl:px-7 xl:py-3.5 xl:text-base"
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

                  <p className="text-[10px] text-blue-400/60 mt-3 text-center italic group-hover:text-blue-400 transition-colors">
                    Tap to view details
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* anchorRef keeps the backdrop inside the Projects section.
          Remove that one prop to make it cover the whole screen again. */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClosed={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
