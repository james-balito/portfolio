import { useState, useEffect, useRef } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FaLinkedin } from "react-icons/fa6";
import { Button } from '../button';

// GSAP
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';

import homeimage from "../../assets/images/home/body-image.png"

const roles = ['Full-Stack Developer', 'Front-End Developer', 'Back-end Developer', 'Web Developer'];

export default function Home() {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);
    const [wordIndex, setWordIndex] = useState(0);
    const [startTyping, setStartTyping] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const introRef = useRef<HTMLHeadingElement>(null);
    const typingRef = useRef<HTMLParagraphElement>(null);
    const socialLinksRef = useRef<HTMLDivElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const profileImageRef = useRef<HTMLDivElement>(null);
    const homeTextRef = useRef<HTMLParagraphElement>(null);

    const currentFullText = roles[wordIndex];

    // Typing Animation
    useEffect(() => {
        if (!startTyping) return;

        let timeout: ReturnType<typeof setTimeout> | undefined;
        if (!isDeleting && charIndex < currentFullText.length) {
            timeout = setTimeout(() => {
                    setText(currentFullText.slice(0, charIndex + 1));
                    setCharIndex(prev => prev + 1);
            }, 100);
        } else if (!isDeleting) {
            timeout = setTimeout(() => setIsDeleting(true), 1600);
        } else if (charIndex > 0) {
            timeout = setTimeout(() => {
                    setText(currentFullText.slice(0, charIndex - 1));
                    setCharIndex(prev => prev - 1);
            }, 45);
        } else {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setWordIndex(prev => (prev + 1) % roles.length);
            }, 45);
        }

        return () => {
            if (timeout) clearTimeout(timeout);
        };
    }, [charIndex, isDeleting, currentFullText, startTyping]);

    const handleDownloadCV = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'James_Balito_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStartTyping(true);
            return;
        }

        const wordElements = homeTextRef.current?.querySelectorAll('.word');
        const tl = gsap.timeline({ delay: 0.1 });

        tl.from(introRef.current, {
            autoAlpha: 0,
            y: 12,
            duration: 0.35,
            ease: "power2.out",
        }).from(
            typingRef.current,
            {
                autoAlpha: 0,
                y: 10,
                duration: 0.3,
                ease: "power2.out",
                onStart: () => setStartTyping(true),
            },
            "<0.08",
        );

        if (wordElements?.length) {
            tl.fromTo(
                wordElements,
                { autoAlpha: 0, y: 6 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.22,
                    stagger: 0.012,
                    ease: "power2.out",
                },
                "-=0.08",
            );
        }

        tl.from(
            [socialLinksRef.current, buttonsRef.current].filter(Boolean),
            {
                autoAlpha: 0,
                y: 10,
                duration: 0.3,
                stagger: 0.08,
                ease: "power2.out",
            },
            "-=0.08",
        ).from(
            profileImageRef.current,
            {
                autoAlpha: 0,
                y: 12,
                duration: 0.4,
                ease: "power2.out",
            },
            "<",
        );
    }, { scope: sectionRef, dependencies: [] });

    const homeText = "Crafting premium digital experiences through modern web technologies, scalable architecture, and user-centered design. Let's build applications that are intuitive, performance, and engineered to grow.";

    const renderAnimatedText = (text: string) => {
        const words = text.split(' ');
        return words.map((word, index) => (
            <span
                key={index}
                className="word inline-block"
                aria-hidden="true"
            >
                <span className="word-inner inline-block">
                    {word}
                </span>
                {index < words.length - 1 && '\u00A0'}
            </span>
        ));
    };

    return (
        <section ref={sectionRef} id="home" className='grid items-center justify-center md:grid-cols-1 md:py-10 lg:grid-cols-2 lg:py-24 xl:justify-between xl:py-28 xl:mx-4'>
            <div className='text-center order-2 md:text-center lg:text-left xl:order-2 xl:text-left'>
                <h1 ref={introRef} id="intro" className="text-sm font-medium leading-relaxed sm:text-base md:text-lg xl:text-xl">
                    Hi! I'm
                    <span className="hero-name">
                        &nbsp;James&nbsp;Balito
                    </span>
                    <span className="text-lg sm:text-xl xl:text-2xl">
                        👋🏼
                    </span>
                </h1>

                <p
                    ref={typingRef}
                    style={{
                        fontFamily: 'var(--Poppins)',
                        borderRight: '3px solid var(--secondary-color)',
                        animation: 'blink 1s step-end infinite'
                    }}
                    className="typing-text inline-block text-lg font-semibold leading-tight text-[var(--secondary-color)] sm:text-xl md:text-2xl xl:text-3xl"
                >
                    {text}
                    <style>{`
                        @keyframes blink {
                            0%, 100% { border-color: var(--secondary-color); }
                            50% { border-color: transparent; }
                        }
                    `}</style>
                </p>

                <br /><br />

                <p
                    ref={homeTextRef}
                    className="para text-[var(--text-color)] text-sm leading-relaxed sm:text-base xl:text-base"
                    style={{ fontFamily: 'var(--Poppins)' }}
                >
                    {renderAnimatedText(homeText)}
                </p>

                <div ref={socialLinksRef} className='social-links flex justify-center md:justify-center lg:justify-start xl:justify-start'>
                    <div className='border border-[var(--secondary-color)]/70 hover:border-[var(--secondary-color)]/90 w-fit h-fit rounded-full p-0.5 mt-5'>
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://github.com/james-balito"
                        >
                            <FaGithub className="text-[var(--secondary-color)]/70 hover:text-[var(--secondary-color)]/90 hover:cursor-pointer w-8 h-8 xl:w-9 xl:h-9" size={30} />
                        </a>
                    </div>
                    <div className='border border-[var(--secondary-color)]/70 hover:border-[var(--secondary-color)]/90 w-fit h-fit rounded-md xl:rounded-md p-0.5 mt-5 ml-5'>
                        <a target="_blank"
                            rel="noopener noreferrer"
                            href="https://www.linkedin.com/in/jamesbalito/"
                        >
                            <FaLinkedin className="text-[var(--secondary-color)]/70 hover:text-[var(--secondary-color)]/90 hover:cursor-pointer w-8 h-8 xl:w-9 xl:h-9" size={30} />
                        </a>
                    </div>
                </div>

                <div ref={buttonsRef} className='buttons-row mt-8 mb-12 flex justify-center gap-3 sm:gap-4 md:my-16 md:justify-center lg:justify-start xl:my-20'>
                    <Button
                        onClick={handleDownloadCV}
                        variant="outline"
                        className='rounded-xl border border-[var(--secondary-color)]/60 bg-[var(--secondary-color)]/70 px-4 py-3 text-xs text-[var(--cv-text-color)]/90 transition-colors hover:bg-[var(--secondary-color)]/90 hover:text-[var(--cv-text-color)] hover:shadow-md/10 cursor-pointer sm:px-5 sm:text-sm md:px-6 xl:text-base'
                        style={{ fontFamily: 'var(--Poppins)' }}
                    >
                        View CV
                    </Button>
                    <Button
                        variant="outline"
                        className='rounded-xl border border-[var(--secondary-color)]/60 px-4 py-3 text-xs text-[var(--secondary-color)]/80 transition-colors hover:border-[var(--secondary-color)]/90 hover:text-[var(--secondary-color)] hover:cursor-pointer hover:shadow-md/10 sm:px-5 sm:text-sm md:px-6 xl:text-base'
                        style={{ fontFamily: 'var(--Poppins)' }}
                    >
                        <a href="#projects"> View My Works</a>
                    </Button>
                </div>
            </div>

            <div ref={profileImageRef} className="profile-image order-1 flex items-center justify-center py-5 xl:order-2 lg:-mt-16 xl:-mt-20 xl:-mr-60 xl:py-24">
                <img src={homeimage} alt="James Balito" className="w-[300px] h-[275px] md:w-[400px] md:h-[350px] lg:w-[500px] lg:h-[450px] xl:w-[650px] xl:h-[600px]" />
            </div>
        </section>
    )
}