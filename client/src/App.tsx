import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './App.css'
import Body from './pages/welcome'

function App() {
  const [showMainContent, setShowMainContent] = useState(false);

  const appRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLHeadingElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      gsap.set(bodyRef.current, { autoAlpha: 1, y: 0 });
      setShowMainContent(true);
      return;
    }

    const openingTl = gsap.timeline({
      onComplete: () => setShowMainContent(true),
    });

    openingTl
      .fromTo(
        introTextRef.current,
        { autoAlpha: 0, y: 40, scale: 0.9 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "back.out(0.8)",
        },
      )
      .to(introTextRef.current, {
        autoAlpha: 0,
        y: -24,
        duration: 0.4,
        delay: 0.65,
        ease: "power2.in",
      })
      .to(
        overlayRef.current,
        { autoAlpha: 0, duration: 0.35, ease: "power2.out" },
        "<",
      );
  }, { scope: appRef, dependencies: [] });

  useGSAP(() => {
    if (!showMainContent) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(bodyRef.current, { autoAlpha: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      bodyRef.current,
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
    );
  }, { scope: appRef, dependencies: [showMainContent] });

  return (
    <div ref={appRef} className="App">
      {/* Opening Animation Overlay */}
      {!showMainContent && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--primary-color)]"
        >
          <h1
            ref={introTextRef}
            className="text-2xl font-bold sm:text-3xl md:text-4xl xl:text-4xl"
          >
            <span className="text-[var(--logo-symbol-color)]">&lt;</span>
            <span className="font-semibold text-[var(--logo-color)]" style={{ fontFamily: 'var(--Jetbrains-Mono)' }}>JB</span>
            <span className="text-[var(--logo-symbol-color)]">/&gt;</span>
          </h1>
        </div>
      )}

      <div ref={bodyRef} className="opacity-0">
        <Body />
      </div>
    </div>
  )
}

export default App