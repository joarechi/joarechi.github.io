"use client";

import { useState } from "react";

const navLinks = [
  { href: "#summary", label: "경력" },
  { href: "#skills", label: "기술" },
  { href: "#projects", label: "프로젝트" },
  { href: "#education", label: "학력" },
  { href: "#apps", label: "개인 프로젝트" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d2d2d7] bg-white">
      <nav className="mx-auto flex h-12 max-w-[56rem] items-center justify-between px-5 md:px-8">
        <a href="#top" className="text-[15px] font-semibold text-[#1d1d1f]">
          조두현
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-[13px] text-[#424245] hover:text-[#0066cc]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="text-[13px] text-[#424245] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "닫기" : "메뉴"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#e8e8ed] bg-white px-5 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[#e8e8ed] py-3 text-[15px] text-[#1d1d1f] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
