import { useState } from "react";
import { LaunchPad } from "./LaunchPad";
import { GITHUB_URL } from "../data/case";

const CONTROL = "transition-all duration-250 ease-in-out";

/**
 * Palantir top bar, copied 1:1 and rebranded:
 * - skipnav: hidden until focused
 * - announcementBar: #333 strip, 14px, closeable, scrolls away
 * - banner: sticky + mix-blend-difference, zero flow height, white wordmark
 * - buttonWrapper: desktop = absolute right/top 30px inside the nav bar;
 *   mobile = fixed at the bottom (Palantir mobile behavior)
 */
export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(true);

  return (
    <>
      {/* skipnav (Palantir skipnav) */}
      <a
        href="#main"
        className="fixed left-8 top-0 z-[690] -translate-y-full bg-[#1e2124] px-[14px] py-[7px] text-[14px] leading-[1.43] text-white transition-transform duration-250 focus:translate-y-0 focus:outline-none"
      >
        Skip to Content
      </a>

      {/* announcementBar (Palantir) — bg #1e2124, white 16px, closeable */}
      {announcement && (
        <div className="relative z-[2] bg-[#1e2124] text-white" role="region" aria-label="Announcement">
          <div className="mx-auto flex max-w-[1440px] items-center px-5 md:px-[30px]">
            <div className="flex-grow py-[15px] text-[16px] leading-[1.43]">
              Ludus Desktop is in active development.{" "}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-[3px] transition-colors duration-250 hover:text-[#999999]"
              >
                View the repository
              </a>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncement(false)}
              aria-label="Close announcement"
              title="Close"
              className="px-[19px] py-[14px] text-white transition-colors duration-250 hover:bg-white hover:text-[#1e2124]"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <polygon
                  points="11.35 1.35 10.65 0.65 6 5.29 1.35 0.65 0.65 1.35 5.29 6 0.65 10.65 1.35 11.35 6 6.71 10.65 11.35 11.35 10.65 6.71 6 11.35 1.35"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* banner (Palantir) — sticky, difference blend, zero flow height */}
      <header className="sticky top-0 z-[600] mix-blend-difference">
        <div className="relative h-0">
          <a
            href="#top"
            aria-label="Link to Ludus homepage"
            className="absolute left-5 top-5 flex h-10 items-center text-white md:left-[30px] md:top-[30px]"
          >
            {/* wordmark — 83×20 like the reference logo geometry */}
            <svg
              width="83"
              height="20"
              viewBox="0 0 83 20"
              className="block"
              role="img"
              aria-label="Ludus"
            >
              <text
                x="0"
                y="16"
                fontFamily="'Hanken Grotesk', sans-serif"
                fontSize="20"
                fontWeight="700"
                letterSpacing="2"
                fill="currentColor"
                textLength="83"
                lengthAdjust="spacingAndGlyphs"
              >
                LUDUS
              </text>
            </svg>
          </a>
        </div>
      </header>

      {/* buttonWrapper (Palantir) — desktop controls in the nav bar band;
          16px, #1e2124, white square controls */}
      <div className="sticky top-0 z-[600] hidden lg:block">
        <div className="relative h-0">
          <div className="absolute right-[30px] top-[30px] flex h-10 items-center justify-end text-[#1e2124]">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={`group mr-[30px] inline-flex h-10 min-w-[calc((100vw-30px*2-30px*11)/12*2+30px)] items-center justify-center border border-current bg-white px-[10px] text-[16px] leading-[1.43] ${CONTROL} hover:border-transparent hover:bg-[#333333] hover:text-white`}
            >
              <span
                aria-hidden
                className="mr-[5px] transition-[padding-bottom] duration-250 group-hover:pb-[6px]"
              >
                ↗
              </span>
              Get Started
            </a>
            <div className="flex items-center">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Search Ludus on GitHub"
                title="Show Search"
                className={`flex h-10 w-10 items-center justify-center border border-current bg-white ${CONTROL} hover:border-[#1e2124] hover:bg-[#1e2124] hover:text-white`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <circle cx="9.543" cy="6.589" r="5.709" stroke="currentColor" />
                  <path stroke="currentColor" d="M6.051 10.524l-4.95 4.949" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Show navigation"
                title="Show Navigation"
                aria-expanded={menuOpen}
                className={`flex h-10 w-10 items-center justify-center border border-current bg-white ${CONTROL} hover:border-[#1e2124] hover:bg-[#1e2124] hover:text-white`}
              >
                <span className="flex flex-col items-center gap-[6px]">
                  <span className="h-px w-5 bg-current" />
                  <span className="h-[2px] w-5 bg-current" />
                  <span className="h-px w-5 bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* buttonWrapper mobile (Palantir) — fixed at the bottom */}
      <div className="fixed bottom-5 left-5 right-5 z-[600] flex items-center justify-between lg:hidden">
        <div className="flex items-center">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Search Ludus on GitHub"
            title="Show Search"
            className={`flex h-10 w-10 items-center justify-center border border-current bg-white ${CONTROL} hover:border-[#1e2124] hover:bg-[#1e2124] hover:text-white`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="9.543" cy="6.589" r="5.709" stroke="currentColor" />
              <path stroke="currentColor" d="M6.051 10.524l-4.95 4.949" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Show navigation"
            title="Show Navigation"
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center border border-current bg-white ${CONTROL} hover:border-[#1e2124] hover:bg-[#1e2124] hover:text-white`}
          >
            <span className="flex flex-col items-center gap-[6px]">
              <span className="h-px w-5 bg-current" />
              <span className="h-[2px] w-5 bg-current" />
              <span className="h-px w-5 bg-current" />
            </span>
          </button>
        </div>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex h-10 min-w-[170px] items-center justify-center gap-[6px] border border-current bg-white px-[10px] text-[16px] leading-[1.43] text-[#1e2124] ${CONTROL} hover:border-transparent hover:bg-[#333333] hover:text-white`}
        >
          <span aria-hidden className="mr-[5px]">
            ↗
          </span>
          Get Started
        </a>
      </div>

      <LaunchPad open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
