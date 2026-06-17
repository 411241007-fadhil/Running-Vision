"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/ideas", label: "Ideas" },
  { href: "/article", label: "Article" },
  { href: "/music", label: "Music" },
];

function BrandLogo({ panel = false }) {
  return (
    <span
      className={`brand-wordmark block whitespace-nowrap ${
        panel ? "text-3xl" : "text-xl"
      }`}
    >
      Running Vision
    </span>
  );
}

function NavLink({ href, label, active, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`nav-link ${active ? "nav-link-active" : ""}`}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-navbar">
        <div className="page-shell flex h-[72px] items-center md:h-[82px]">
          <Link href="/" aria-label="Running Vision - Home" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav
            className="ml-auto hidden items-center gap-3 md:flex"
            aria-label="Navigasi utama"
          >
            {links.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={pathname === link.href}
              />
            ))}
            <a href="#content-search" className="nav-link">
              Search
            </a>
            <a href="#newsletter" className="rv-button rv-button-dark ml-2">
              Subscribe
            </a>
          </nav>

          <button
            type="button"
            className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full text-black transition-colors duration-300 hover:bg-black/5 active:scale-95 md:hidden"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-6 w-6 fill-none stroke-current stroke-2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      <aside
        className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Running Vision - Home"
            onClick={() => setOpen(false)}
          >
            <BrandLogo panel />
          </Link>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full bg-black text-3xl leading-none text-white"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
          >
            {"\u00D7"}
          </button>
        </div>

        <nav className="mt-16 grid gap-5" aria-label="Navigasi mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="mobile-menu-link"
            >
              <span>{link.label}</span>
              {pathname === link.href && <em>Selected</em>}
            </Link>
          ))}
          <a
            href="#newsletter"
            onClick={() => setOpen(false)}
            className="rv-button rv-button-dark mt-6 justify-center"
          >
            Subscribe
          </a>
        </nav>
      </aside>

      <nav className="mobile-dock" aria-label="Navigasi cepat mobile">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "mobile-dock-active" : ""}
          >
            {link.label}
          </Link>
        ))}
        <a href="#content-search">Search</a>
      </nav>
    </>
  );
}