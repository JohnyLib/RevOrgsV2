"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useQuiz } from "@/components/QuizContext";
import { motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

export default function Navbar() {
  const { openQuiz } = useQuiz();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Определение активной секции
      const sections = ["home", "results", "about", "services", "portfolio", "team", "faq", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Вызов при монтировании

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Главная", id: "home" },
    { href: "#results", label: "Результаты", id: "results" },
    { href: "#about", label: "О нас", id: "about" },
    { href: "#services", label: "Услуги", id: "services" },
    { href: "#portfolio", label: "Портфолио", id: "portfolio" },
    { href: "#team", label: "Команда", id: "team" },
    { href: "#faq", label: "FAQ", id: "faq" },
    { href: "#contact", label: "Контакты", id: "contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    
    if (element) {
      const offsetTop = element.offsetTop - 80; // Учитываем высоту навбара
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
      setActiveSection(targetId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white dark:bg-secondary-900 shadow-lg border-b border-secondary-200 dark:border-secondary-700"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo isScrolled={isScrolled} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`transition-all duration-200 font-medium relative ${
                    isScrolled
                      ? isActive
                        ? "text-accent-600 dark:text-accent-500"
                        : "text-secondary-700 dark:text-secondary-300 hover:text-accent-600 dark:hover:text-accent-500"
                      : isActive
                        ? "text-white"
                        : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-600"></span>
                  )}
                </Link>
              );
            })}
            <ThemeToggle />
            <motion.button
              onClick={openQuiz}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                isScrolled
                  ? "bg-accent-600 text-white hover:bg-accent-700 shadow-lg"
                  : "bg-accent-600 text-white hover:bg-accent-700 shadow-lg"
              }`}
            >
              Get in Touch
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors rounded-lg ${
              isScrolled
                ? "text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden py-4 border-t ${
            isScrolled ? "border-secondary-200 dark:border-secondary-700" : "border-white/20"
          }`}>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`transition-colors duration-200 font-medium py-2 px-2 rounded ${
                      isScrolled
                        ? isActive
                          ? "text-accent-600 bg-accent-50"
                          : "text-secondary-700 hover:text-accent-600 hover:bg-secondary-50"
                        : isActive
                          ? "text-white bg-white/10"
                          : "text-white hover:text-white/80 hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <motion.button
                onClick={() => {
                  openQuiz();
                  setIsMobileMenuOpen(false);
                }}
                whileTap={{ scale: 0.95 }}
                className={`mt-2 px-4 py-2 rounded-lg font-semibold text-center ${
                  isScrolled
                    ? "bg-accent-600 text-white hover:bg-accent-700"
                    : "bg-accent-600 text-white hover:bg-accent-700"
                }`}
              >
                Get in Touch
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
