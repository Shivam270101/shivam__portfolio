"use client";

import { useState } from "react";
import { profile } from "@/lib/content";
import { toggleDocumentTheme } from "@/lib/theme";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md transition-colors duration-300">
      <div className="h-[2px] w-full bg-gradient-to-r from-accent via-wire to-spark" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 font-mono text-[13px]">
        <a
          href="#top"
          className="flex items-center gap-2 text-ink transition-colors hover:text-accent"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-tr from-accent to-wire" />
          <span className="font-semibold tracking-tight">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-7 text-muted md:flex">
          {profile.navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDocumentTheme}
            aria-label="Toggle day and night theme"
            title="Toggle day / night mode"
            className="grid h-9 w-9 place-items-center rounded-md border border-line-strong bg-panel text-accent transition-colors hover:border-accent hover:bg-panel-soft"
          >
            <svg
              className="theme-icon-sun h-4 w-4 text-spark"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="theme-icon-moon h-4 w-4 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="grid h-9 w-9 place-items-center rounded-md border border-line-strong bg-panel text-ink transition-colors hover:border-accent md:hidden"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-panel px-6 py-4 font-mono text-sm md:hidden">
          <div className="flex flex-col gap-3">
            {profile.navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-muted transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-block w-fit rounded-md bg-accent px-4 py-2 text-xs font-medium text-white"
            >
              {profile.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
