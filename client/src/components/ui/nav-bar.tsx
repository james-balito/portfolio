import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const wasScrolledRef = useRef(false);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const mobileMenuAnimationRef = useRef<gsap.core.Tween | null>(null);
  const navLinks = [
    {
      label: "About",
      href: "#about",
    },
    {
      label: "Certificates",
      href: "#certifications",
    },
    {
      label: "Work Experience",
      href: "#experience",
    },
    {
      label: "Projects",
      href: "#projects",
    },
  ];

  // Scroll animation effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (wasScrolledRef.current === isScrolled) return;

      wasScrolledRef.current = isScrolled;
      setScrolled(isScrolled);

      if (animationRef.current) {
        animationRef.current.kill();
      }

      animationRef.current = gsap.to(navRef.current, {
        top: isScrolled ? "8px" : "0px",
        duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 0.2,
        ease: "power2.out",
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (mobileMenuRef.current) {
      if (mobileMenuAnimationRef.current) {
        mobileMenuAnimationRef.current.kill();
      }

      if (mobileMenuOpen) {
        mobileMenuAnimationRef.current = gsap.fromTo(
          mobileMenuRef.current,
          {
            height: 0,
            opacity: 0,
            display: "none",
          },
          {
            height: "auto",
            opacity: 1,
            display: "block",
            duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? 0
              : 0.2,
            ease: "power2.out",
          },
        );
      } else {
        mobileMenuAnimationRef.current = gsap.to(mobileMenuRef.current, {
          height: 0,
          opacity: 0,
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 0
            : 0.18,
          ease: "power2.out",
          onComplete: () => {
            if (mobileMenuRef.current) {
              mobileMenuRef.current.style.display = "none";
            }
          },
        });
      }
    }

    return () => {
      if (mobileMenuAnimationRef.current) {
        mobileMenuAnimationRef.current.kill();
      }
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      id="nav"
      className={`nav sticky z-50 top-0 ${scrolled ? "scrolled" : ""}`}
    >
      <div className="px-4">
        <div className="flex justify-between items-center py-2 lg:py-3 xl:py-3">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              // 👈 1. Prevent default anchor jump (optional, but smoother)
              e.preventDefault();

              // 👈 2. Smooth scroll to top
              window.scrollTo({ top: 0, behavior: "smooth" });

              // 👈 3. Instantly reset the navbar state
              setScrolled(false);

              // 👈 4. If mobile menu is open, close it
              closeMobileMenu();
            }}
            className="group text-xl sm:text-2xl transition-colors duration-200"
          >
            <span className="text-[var(--logo-symbol-color)] group-hover:text-[var(--logo-symbol-color)]/80">
              &lt;
            </span>
            <span
              className="font-semibold text-[var(--logo-color)] group-hover:text-[var(--logo-color)]/80"
              style={{ fontFamily: "var(--Jetbrains-Mono)" }}
            >
              JB
            </span>
            <span className="text-[var(--logo-symbol-color)]  group-hover:text-[var(--logo-symbol-color)]/80">
              /&gt;
            </span>
          </a>

          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden md:hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm lg:text-sm xl:text-base font-medium text-[var(--text-color)] hover:text-[var(--secondary-color)] transition-colors"
                style={{ fontFamily: "var(--Poppins)" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="h-9 flex items-center justify-center px-5 py-5 border border-[var(--secondary-color)]/50 bg-transparent rounded-xl text-sm xl:text-base text-[var(--secondary-color)] font-medium transition-colors duration-200 hover:bg-[var(--secondary-color)] hover:text-white cursor-pointer"
              style={{ fontFamily: "var(--Poppins)" }}
            >
              Book a Call
            </a>
          </div>

          {/* Mobile Menu Button - Visible only on mobile */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[var(--text-color)]" />
            ) : (
              <Menu className="w-6 h-6 text-[var(--text-color)]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu - Separate container */}
      <div
        ref={mobileMenuRef}
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className="md:hidden overflow-hidden bg-[var(--nav-bg)]/10 border-t border-[var(--border-color)]"
        style={{ display: "none" }}
      >
        <div className="px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMobileMenu}
              className="block py-2 text-[var(--text-color)] text-center text-sm font-medium hover:text-[var(--secondary-color)] transition-colors border-b border-transparent hover:border-[var(--secondary-color)] sm:text-base"
              style={{ fontFamily: "var(--Poppins)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMobileMenu}
            className="block w-full text-center py-3 mt-2 px-4 border border-[var(--secondary-color)]/50 bg-transparent rounded-xl text-sm text-[var(--secondary-color)] font-medium transition-all duration-300 hover:bg-[var(--secondary-color)] hover:text-white cursor-pointer"
            style={{ fontFamily: "var(--Poppins)" }}
          >
            Book a Call
          </a>
        </div>
      </div>
    </nav>
  );
}
