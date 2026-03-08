"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg py-3" : "bg-white shadow-sm py-3"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-black">
            SVRA Properties
          </Link>

          {/*  */}
          {pathname === "/signin" || pathname === "/signup" ? (
            <div className="hidden md:flex items-center space-x-8">
              <span className="text-sm text-gray-600">
                {pathname == "/signup"
                  ? `Already have an account?`
                  : `Don't have an account?`}
              </span>
              {pathname == "/signup" ? (
                <Link
                  href="/signin"
                  className="text-sm border border-teal-700 text-teal-700 px-6 py-2 rounded-lg hover:bg-teal-700 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              ) : (
                <Link
                  href="/signup"
                  className="text-sm border border-teal-700 text-teal-700 px-6 py-2 rounded-lg hover:bg-teal-700 hover:text-white transition-colors"
                >
                  Sign Up
                </Link>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 text-sm hover:text-teal-700 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/signin"
                className="text-sm border border-teal-700 text-teal-700 px-6 py-2 rounded-lg hover:bg-teal-700 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="bg-teal-700 text-sm text-white px-5 py-2 rounded-lg hover:bg-teal-600 transition-colors"
              >
                Get Started
              </Link>
            </div>
          )}
          {/*  */}
          {/* Desktop Menu */}
          {/* <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-700 text-sm hover:text-teal-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/signin"
              className="text-sm border border-teal-700 text-teal-700 px-6 py-2 rounded-lg hover:bg-teal-700 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="bg-teal-700 text-sm text-white px-5 py-2 rounded-lg hover:bg-teal-600 transition-colors"
            >
              Get Started
            </Link>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-4 pb-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block py-2 text-gray-700 hover:text-teal-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/signin"
              className="block py-2 text-gray-700 hover:text-teal-700"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="block py-2 bg-teal-700 text-white text-center rounded-lg hover:bg-teal-600"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
