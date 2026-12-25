"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // The dashboard has its own navigation
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) return null;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur shadow-sm py-3">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-black">
            SVRA Properties
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="text-sm text-gray-700 hover:text-teal-700 transition-colors">
                {item.label}
              </Link>
            ))}
            {pathname !== "/signin" && (
              <Link href="/signin" className="text-sm font-medium text-gray-700 hover:text-teal-700 transition-colors">
                Sign In
              </Link>
            )}
            {pathname !== "/contact" && (
              <Link href="/contact" className="text-sm font-medium bg-teal-700 text-white px-5 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                Contact Us
              </Link>
            )}
          </div>

          <button className="md:hidden text-gray-900" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-4 pb-2 space-y-1">
            {[...navItems, { label: "Sign In", href: "/signin" }].map((item) => (
              <Link key={item.label} href={item.href} onClick={close} className="block py-2 text-gray-700 hover:text-teal-700">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={close} className="block py-2 bg-teal-700 text-white text-center rounded-lg">
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
