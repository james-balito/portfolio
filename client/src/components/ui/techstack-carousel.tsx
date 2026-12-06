import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function TechStackCarousel() {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const carouselRef = useRef(null);
    
    // State to track the active item on mobile/tablet
    const [activeId, setActiveId] = useState<number | null>(null);

    const techStack = [
        { id: 1, icon: "/tech-stacks/react.png", name: "React" },
        { id: 2, icon: "/tech-stacks/typescript.png", name: "TypeScript" },
        { id: 3, icon: "/tech-stacks/tailwindcss.png", name: "TailwindCSS" },
        { id: 4, icon: "/tech-stacks/laravel.png", name: "Laravel" },
        { id: 5, icon: "/tech-stacks/php.png", name: "PHP" },
        { id: 6, icon: "/tech-stacks/javascript.png", name: "JavaScript" },
        { id: 7, icon: "/tech-stacks/html5.png", name: "HTML5" },
        { id: 8, icon: "/tech-stacks/css3.png", name: "CSS3" },
        { id: 9, icon: "/tech-stacks/gsap.png", name: "GSAP" },
    ];

    gsap.registerPlugin(ScrollTrigger);

    // Close active state when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveId(null);
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    useGSAP(() => {
        const techItems = gsap.utils.toArray(".tech-item");

        gsap.set([titleRef.current, subtitleRef.current], {
            opacity: 0,
            y: 30
        });

        gsap.set(carouselRef.current, {
            opacity: 0,
            y: 50,
            scale: 0.95
        });

        gsap.set(techItems, {
            opacity: 0,
            scale: 0.8,
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 100%",
                end: "top 100%",
                toggleActions: "play none none none",
            }
        });

        tl.to(titleRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out(1.7)"
        })
            .to(subtitleRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out"
            }, "-=0.3")
            tl.to(carouselRef.current, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.4,
                ease: "power3.out"
            }, "-=0.2")
            .to(techItems, {
                opacity: 1,
                scale: 1,
                duration: 0.1,
            });
    }, []);

    return (
        <>
            <section ref={sectionRef} className="relative">
                <header className={`pt-10 pb-10 md:pt-20 md:pb-10 xl:pt-20 xl:pb-10`}>
                <h1
                    ref={titleRef}
                    style={{ fontFamily: 'var(--Instrument-Serif)' }}
                    className="flex justify-center font-black text-2xl xl:text-3xl text-[var(--text-color)] xl:mt-20"
                >
                    Tech Stack
                </h1>
                <p
                    ref={subtitleRef}
                    className="flex justify-center text-[var(--text-color)]/70 text-sm xl:text-normal"
                >
                    Languages & Frameworks I acquired knowledge in
                </p>
                </header>

                <div className="flex justify-center">
                    <div ref={carouselRef} className="relative overflow-hidden">
                        <div className="overflow-hidden mask-gradient">
                            {/* 👈 Added dynamic class to control pause state */}
                            <div className={`flex animate-endless-scroll gap-3 gap-7 md:gap-10 lg:gap-10 xl:gap-20 ${activeId !== null ? 'animation-paused' : ''}`}>
                                {[...techStack, ...techStack, ...techStack].map((tech, i) => {
                                    const isActive = activeId === tech.id;

                                    return (
                                    <div
                                        key={i}
                                        onClick={(e) => {
                                            // Only allow toggle on mobile/tablet (screens < 1024px)
                                            if (window.innerWidth < 1025) {
                                                e.stopPropagation();
                                                setActiveId(isActive ? null : tech.id);
                                            }
                                        }}
                                        className="tech-item group mx-2 xl:w-28 xl:h-28 flex flex-col items-center justify-center gap-2 rounded-xl flex-shrink-0 transition-all duration-300 lg:cursor-default cursor-pointer"
                                    >
                                        <img
                                            src={tech.icon}
                                            alt={tech.name}
                                            // 👈 Use lg: to keep desktop purely CSS hover driven
                                            className={`w-15 h-15 md:w-18 md:h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22 object-contain transition-all duration-300 
                                           brightness-75 contrast-125 saturate-0 grayscale
                                           lg:group-hover:brightness-100 lg:group-hover:contrast-100 
                                           lg:group-hover:saturate-100 lg:group-hover:grayscale-0
                                           ${isActive 
                                                ? "!brightness-100 !contrast-100 !saturate-100 !grayscale-0" 
                                                : ""
                                           }`}
                                        />
                                        <span 
                                            // 👈 Use lg: so text only shows on hover for desktop
                                            className={`text-sm font-medium text-[var(--text-color)] transition-all duration-300 
                                                ${isActive 
                                                    ? "opacity-70" 
                                                    : "opacity-0 lg:group-hover:opacity-70"
                                                }`}
                                        >
                                            {tech.name}
                                        </span>
                                    </div>
                                )})}
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                    @keyframes endlessScroll {
                        0% {
                            transform: translateX(0);
                        }
                        100% {
                            transform: translateX(-33.33%);
                        }
                    }
                    
                    .animate-endless-scroll {
                        animation: endlessScroll 35s linear infinite;
                        width: max-content;
                        display: flex;
                    }
                    
                    /* 👈 Only pause when activeId is not null */
                    .animation-paused {
                        animation-play-state: paused !important;
                    }

                    .mask-gradient {
                        mask-image: linear-gradient(
                            to right,
                            transparent,
                            black 20%,
                            black 95%,
                            transparent
                        );
                        -webkit-mask-image: linear-gradient(
                            to right,
                            transparent,
                            black 20%,
                            black 95%,
                            transparent
                        );
                    }
                `}</style>
            </section>
        </>
    )
}