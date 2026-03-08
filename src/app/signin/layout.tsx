import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SVRA Properties - Simplify Property Tax Management",
  description:
    "Comprehensive platform for property owners, managers, tenants, and investors to manage taxation, expenses, claims, and rental agreements with ease.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="signin-layout">
      {/* <Navbar /> */}
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
