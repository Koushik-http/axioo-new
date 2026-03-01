// components/Header.tsx
"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "TEAM", path: "/team" },
    { name: "CONTACT", path: "/contact" },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200">
      
      {/* Full Width Container */}
      <div className="w-full px-8 lg:px-16">
        
        {/* Navbar */}
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold tracking-tight hover:opacity-70 transition"
          >
            AXIOO
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.path}
                className="text-sm font-medium relative group transition"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1"
            aria-label="Toggle Menu"
          >
            <span className={`w-6 h-[2px] bg-black transition-all ${isMobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`w-6 h-[2px] bg-black transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-[2px] bg-black transition-all ${isMobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-8 py-4 space-y-4">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}