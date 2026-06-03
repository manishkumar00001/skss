import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Shield, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY_SHORT_NAME, COMPANY_PHONE } from "../data/company";

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleScroll() { setScrolled(window.scrollY > 20); }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = (path) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  const toggleDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-sm"}`}
    >
      {/* Top bar — phone number */}
      <div className="bg-[#1e3a8a] text-white text-xs hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex justify-end items-center gap-4">
          <a href={`tel:${COMPANY_PHONE}`} className="flex items-center gap-1.5 hover:text-orange-300 transition-colors">
            <Phone className="w-3 h-3" />
            {COMPANY_PHONE}
          </a>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="font-extrabold text-[#1e3a8a] text-sm tracking-wide">{COMPANY_SHORT_NAME}</div>
              <div className="text-orange-500 text-[10px] font-semibold tracking-wider leading-none">SECURITY SERVICES</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center">
            {NAV_LINKS.map((link) => {
              if (link.children) {
                const isOpen = openDropdown === link.label;
                return (
                  <div key={link.label} className="relative">
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      className={`flex items-center gap-0.5 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                        isActive(link.path)
                          ? "text-[#1e3a8a] bg-blue-50"
                          : "text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                        <Link href={link.path}>
                          <span
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-sm font-semibold text-[#1e3a8a] hover:bg-blue-50 cursor-pointer"
                          >
                            Overview
                          </span>
                        </Link>
                        <div className="h-px bg-gray-100 my-1 mx-3" />
                        {link.children.map((child, i) => (
                          <Link key={i} href={child.path}>
                            <span
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2 text-sm text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50 cursor-pointer transition-colors"
                            >
                              {child.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link key={link.path} href={link.path}>
                  <span
                    className={`block px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isActive(link.path)
                        ? "text-[#1e3a8a] bg-blue-50"
                        : "text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block shrink-0 ml-2">
            <Link href="/contact">
              <span className="px-4 py-2 rounded-lg gradient-accent text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer shadow-md whitespace-nowrap">
                Get a Quote
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 space-y-1 max-h-[80vh] overflow-y-auto">
          <a
            href={`tel:${COMPANY_PHONE}`}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#1e3a8a]"
          >
            <Phone className="w-4 h-4" />
            {COMPANY_PHONE}
          </a>
          <div className="h-px bg-gray-100 my-1" />
          {NAV_LINKS.map((link) => {
            if (link.children) {
              const isExpanded = mobileExpanded === link.label;
              return (
                <div key={link.label}>
                  <div className="flex items-center justify-between">
                    <Link href={link.path}>
                      <span
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 text-sm font-semibold text-[#1e3a8a] cursor-pointer"
                      >
                        {link.label}
                      </span>
                    </Link>
                    <button
                      onClick={() => setMobileExpanded(isExpanded ? null : link.label)}
                      className="p-2 text-gray-500"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-blue-100 pl-3">
                      {link.children.map((child, i) => (
                        <Link key={i} href={child.path}>
                          <span
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-sm text-gray-600 hover:text-[#1e3a8a] cursor-pointer"
                          >
                            {child.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link key={link.path} href={link.path}>
                <span
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
                    isActive(link.path)
                      ? "text-[#1e3a8a] bg-blue-50"
                      : "text-gray-700 hover:text-[#1e3a8a] hover:bg-blue-50"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
          <div className="pt-2">
            <Link href="/contact">
              <span
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-4 py-2.5 rounded-lg gradient-accent text-white text-sm font-semibold cursor-pointer"
              >
                Get a Quote
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
