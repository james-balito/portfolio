import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import certificate1 from "../../assets/images/certificates/publicationcerti.png";
import CertificateModal from "../certificate-modal";

interface Certificate {
  id: number;
  img: string;
  title: string;
  description: string;
  date: string;
  link: string;
}

gsap.registerPlugin(ScrollTrigger);

const certificates: Certificate[] = [
  {
    id: 1,
    img: certificate1,
    title: "Web-Based Veterinary Appointments & Pet Product Shopping System",
    description:
      "IJCSMC-published capstone project (April 2026): Web Veterinary Appointment and Pet Product Shopping with Online Payment Services.",
    date: "May 2026",
    link: "https://www.researchgate.net/publication/405284341_WEB-ACCESS_VETERINARY_APPOINTMENTS_AND_PET_PRODUCT_SHOPPING_WITH_ONLINE_PAYMENT_SERVICES",
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // The certificate currently open in the modal (null = closed)
  const [zoomedCert, setZoomedCert] = useState<Certificate | null>(null);

  // Scroll-in animation for the section
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(headerRef.current, { opacity: 0, y: 24 });
    gsap.set(containerRef.current, { opacity: 0, y: 14 });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      })
      .to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
      })
      .to(
        containerRef.current,
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.2",
      );
  }, { scope: sectionRef, dependencies: [] });

  const single = certificates.length === 1;

  return (
    <>
      <section
        ref={sectionRef}
        id="certifications"
        className="flex flex-col items-center justify-center py-24"
      >
        <h1
          ref={headerRef}
          className="section-title mb-20 flex items-center justify-center"
        >
          Certifications
        </h1>

        <div
          ref={containerRef}
          className={`mx-5 grid gap-10 md:mx-10 lg:mx-20 ${
            single
              ? "max-w-3xl grid-cols-1 place-items-center"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {certificates.map((certificate) => (
            // A div that behaves like a button: clickable AND reachable with
            // the keyboard (Tab, then Enter or Space).
            <div
              key={certificate.id}
              role="button"
              tabIndex={0}
              aria-label={`View certificate: ${certificate.title}`}
              onClick={() => setZoomedCert(certificate)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoomedCert(certificate);
                }
              }}
              className={`cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary-color)] ${
                single ? "w-full max-w-lg" : "w-full"
              }`}
            >
              <div className="project group overflow-hidden rounded-2xl border border-[var(--border-color)] shadow-md transition-shadow duration-300 hover:shadow-lg">
                <div className="overflow-hidden rounded-t-2xl">
                  <img
                    src={certificate.img}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col border-t-[var(--border-color)] bg-white p-5 dark:bg-[var(--bg-color)]">
                  <h2
                    className="card-title -mt-2 mb-2 text-center text-[var(--text-color)]"
                  >
                    {certificate.title}
                  </h2>
                  <p className="my-2 text-center text-xs leading-relaxed text-[var(--text-color)]/80 sm:text-sm md:text-sm lg:text-sm xl:text-sm">
                    {certificate.description}
                  </p>
                  <span className="mt-2 text-center text-[11px] text-[var(--text-color)]/60 sm:text-xs md:text-xs lg:text-xs xl:text-sm">
                    Published Date: {certificate.date}
                  </span>
                  <span className="mt-5 flex justify-center text-xs text-[var(--text-color)]/60 group-hover:text-[var(--secondary-color)] sm:text-sm">
                    Tap to view certificate
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mounted while open. It animates itself in, and animates out before
          calling onClosed, which is when we finally remove it. */}
      {zoomedCert && (
        <CertificateModal
          certificate={zoomedCert}
          onClosed={() => setZoomedCert(null)}
        />
      )}
    </>
  );
}