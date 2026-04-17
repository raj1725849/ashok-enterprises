/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/#projects" },
  { name: "Blog", href: "/#blog" },
  { name: "Reviews", href: "/#reviews" },
  { name: "Contact", href: "/#contact" },
];

interface NavbarProps {
  isAdmin: boolean;
}

export default function Navbar({ isAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerLogin = () => {
    window.dispatchEvent(new CustomEvent('open-admin-login'));
    setIsOpen(false);
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/#") && location.pathname === "/") {
      const id = href.split("#")[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-40 transition-all duration-300 h-[72px] flex items-center shadow-lg border-b border-brand-medium ${
        scrolled || location.pathname !== "/" ? "bg-brand-dark/95 backdrop-blur-md" : "bg-brand-dark"
      }`}
    >
      <div className="max-w-7xl w-full mx-auto px-4 md:px-10 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="font-serif text-[18px] md:text-[22px] font-bold text-white leading-tight">
            ASHOK ENTERPRISES
          </span>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[1px] md:tracking-[2px] text-brand-light-green font-medium">
            Real Estate Consultant
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="text-brand-off-white hover:text-brand-light-green transition-colors font-medium text-sm relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-light-green transition-all group-hover:w-full"></span>
            </Link>
          ))}
          
          {!isAdmin && (
            <button 
              onClick={triggerLogin}
              className="ml-4 bg-brand-light-green text-brand-darkest px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4">
          {!isAdmin && (
            <button 
              onClick={triggerLogin}
              className="md:hidden bg-brand-light-green text-brand-darkest px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase tracking-widest"
            >
              Login
            </button>
          )}
          <button 
            className="md:hidden text-brand-off-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-[72px] bg-brand-darkest z-50 flex flex-col items-center justify-center p-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-2xl font-serif text-brand-off-white hover:text-brand-light-green transition-colors py-4 uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            
            {!isAdmin && (
              <button 
                onClick={triggerLogin}
                className="mt-8 text-2xl font-serif text-brand-light-green uppercase tracking-widest border-b-2 border-brand-light-green pb-1"
              >
                Admin Login
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
