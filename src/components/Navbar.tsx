"use client";

import Link from "next/link";

const navLinks = [
  { href: "#الرئيسية", label: "الرئيسية" },
  { href: "#عني", label: "عني" },
  { href: "#مهاراتي", label: "مهاراتي" },
  { href: "#تواصل", label: "تواصل" },
];

export default function Navbar() {
  return (
    <header className="navbar-glass fixed top-0 left-0 right-0 z-50">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold gold-gradient tracking-tight hover:opacity-90 transition-opacity"
        >
          مبرمج الحاضر
        </Link>
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-gold-light/80 hover:text-gold-accent font-medium transition-colors duration-200 relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-gold-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
