import { useEffect, useRef, useState } from "react";

const navigationLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Explore Gifts", href: "#explore-gifts" },
  { label: "Occasions", href: "#occasions" },
  { label: "About Us", href: "#about-us" },
];

const linkStyle: React.CSSProperties = {
  display: "block",
  padding: "10px 12px",
  color: "#F5F0FC",
  fontFamily: "Inter, sans-serif",
  fontSize: "13.5px",
  fontWeight: 500,
  letterSpacing: "normal",
  lineHeight: 1.25,
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: "color 180ms ease",
};

export function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isVisibleRef = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heroSection = document.querySelector<HTMLElement>("main > section");

    const updateVisibility = () => {
      const nextIsVisible = heroSection
        ? heroSection.getBoundingClientRect().bottom <= 1
        : window.scrollY > 100;
      if (isVisibleRef.current === nextIsVisible) {
        return;
      }

      isVisibleRef.current = nextIsVisible;
      setIsVisible(nextIsVisible);
      if (!nextIsVisible) {
        setIsMenuOpen(false);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    mobileNavigationRef.current
      ?.querySelector<HTMLAnchorElement>("a")
      ?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header
      aria-hidden={!isVisible}
      inert={!isVisible}
      data-giftcircle-floating-nav
      className="fixed z-50"
      style={{
        left: "50%",
        top: "24px",
        width: "min(640px, calc(100% - 32px))",
        transform: `translate(-50%, ${isVisible ? "0" : "-12px"})`,
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? "visible" : "hidden",
        pointerEvents: isVisible ? "auto" : "none",
        transition:
          "opacity 300ms ease, transform 300ms ease, visibility 300ms ease",
      }}
    >
      <style>{`
        [data-giftcircle-nav-links] a:hover,
        [data-giftcircle-nav-links] a:focus-visible,
        [data-giftcircle-mobile-links] a:hover,
        [data-giftcircle-mobile-links] a:focus-visible {
          color: #B9A5FF !important;
        }
        [data-giftcircle-mobile-links][hidden] {
          display: none !important;
        }
        @media (max-width: 767px) {
          [data-giftcircle-nav-capsule] {
            width: 58px !important;
            margin-inline: auto;
            padding: 0 !important;
          }
          [data-giftcircle-nav-links] {
            display: none !important;
          }
          [data-giftcircle-menu-button] {
            display: inline-flex !important;
          }
          [data-giftcircle-mobile-links]:not([hidden]) {
            display: flex !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-giftcircle-floating-nav],
          [data-giftcircle-nav-links] a,
          [data-giftcircle-mobile-links] a {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
      <div
        data-giftcircle-nav-capsule
        className="rounded-pill"
        style={{
          display: "flex",
          width: "100%",
          height: "58px",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 18px",
          border: "1px solid rgba(185, 165, 255, 0.17)",
          borderRadius: "9999px",
          backgroundColor: "rgba(22, 13, 43, 0.88)",
          backdropFilter: "blur(22px)",
          boxShadow: "0 16px 42px rgba(5, 3, 16, 0.38)",
        }}
      >
        <nav
          aria-label="Primary navigation"
          data-giftcircle-nav-links
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          {navigationLinks.map(({ label, href }) => (
            <a
              key={label}
              data-giftcircle-nav-link
              href={href}
              style={linkStyle}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          data-giftcircle-menu-button
          onClick={() => setIsMenuOpen((open) => !open)}
          style={{
            display: "none",
            width: "40px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            border: 0,
            borderRadius: "9999px",
            padding: 0,
            color: "#F5F0FC",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <span style={{ width: 18, height: 1.5, borderRadius: 1, background: "currentColor" }} />
            <span style={{ width: 18, height: 1.5, borderRadius: 1, background: "currentColor" }} />
            <span style={{ width: 18, height: 1.5, borderRadius: 1, background: "currentColor" }} />
          </span>
        </button>

        <nav
          ref={mobileNavigationRef}
          id="mobile-primary-navigation"
          aria-label="Mobile navigation"
          data-giftcircle-mobile-links
          hidden={!isMenuOpen}
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            left: "50%",
            width: "min(280px, calc(100vw - 32px))",
            transform: "translateX(-50%)",
            flexDirection: "column",
            gap: "4px",
            padding: "10px",
            border: "1px solid rgba(185, 165, 255, 0.17)",
            borderRadius: "24px",
            backgroundColor: "rgba(22, 13, 43, 0.96)",
            backdropFilter: "blur(22px)",
            boxShadow: "0 16px 42px rgba(5, 3, 16, 0.38)",
          }}
        >
          {navigationLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              style={linkStyle}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
