// src/components/Navbar.jsx
"use client";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const [active, setActive] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Optional: Scroll spy to update active tab while scrolling
  useEffect(() => {
    const handleScroll = () => {
      let current = "Home";
      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section) {
          const top = section.offsetTop - 100;
          if (window.scrollY >= top) {
            current = item.name;
          }
        }
      });
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (itemName) => {
    setActive(itemName);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-4 z-50 w-full flex justify-center px-4">
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-2 lg:gap-4 bg-white/90 rounded-full px-4 lg:px-6 py-2 backdrop-blur-md shadow-xl">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setActive(item.name)}
            className={cn(
              "relative px-3 lg:px-5 py-2 rounded-full cursor-pointer transition-all duration-300 group text-sm lg:text-base whitespace-nowrap",
              active === item.name ? "bg-blue-400 text-white" : "text-black"
            )}
          >
            <span className="relative z-10">{item.name}</span>
            <span className="absolute left-0 -bottom-1 h-0.5 bg-blue-400 w-0 group-hover:w-full transition-all duration-300"></span>
          </a>
        ))}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden w-full max-w-sm">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-full bg-white/90 rounded-full px-6 py-3 backdrop-blur-md shadow-xl flex items-center justify-between mb-12"
          aria-label="Toggle menu"
        >
          <span className="font-medium text-black">{active}</span>
          <svg
            className={cn(
              "w-6 h-6 transition-transform duration-300",
              mobileMenuOpen && "rotate-180"
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl py-4 px-2 animate-in fade-in slide-in-from-top-5 duration-300">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.name)}
                className={cn(
                  "block px-6 py-3 rounded-2xl transition-all duration-300 my-1",
                  active === item.name
                    ? "bg-blue-400 text-white"
                    : "text-black hover:bg-gray-100"
                )}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}