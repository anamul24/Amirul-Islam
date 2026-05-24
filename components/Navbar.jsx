"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download, Loader2 } from "lucide-react";

const NAV_LINKS = [
  { key: "home", label: "Home", href: "/", anchor: "#home" },
  { key: "about", label: "About", href: "/about", anchor: "#about" },
  { key: "expertise", label: "Expertise", href: "/expertise", anchor: "#expertise" },
  { key: "experience", label: "Experience", href: "/experience", anchor: "#experience" },
  { key: "publications", label: "Publications", href: "/publications", anchor: "#publications" },
  { key: "contact", label: "Contact", href: "/contact", anchor: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (pathname === "/") {
      document.querySelector(link.anchor)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(link.href);
    }
  };

  const isActive = (link) => {
    if (pathname === "/" && link.href === "/") return true;
    if (pathname !== "/" && pathname === link.href) return true;
    return false;
  };

  const handleDownloadCV = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const blob = new Blob(["Simulated CV content for Amirul Islam"], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = "Amirul_Islam_CV.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setIsDownloading(false);
      setMobileMenuOpen(false);
    }, 1200);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled || pathname !== "/"
            ? "bg-[#1a1f2c]/90 backdrop-blur-md border-b border-slate-800 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link
            href="/"
            className="flex flex-col items-start transition-opacity hover:opacity-80 text-left"
          >
            <span className="font-serif text-3xl font-bold tracking-wider text-slate-100">AIS</span>
            <span className="text-xs text-slate-400 font-light uppercase tracking-widest mt-1">
              Law & Global Operations
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  isActive(link) ? "text-[#A48252]" : "text-slate-300 hover:text-[#A48252]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            className="md:hidden text-slate-300 hover:text-slate-100"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#1a1f2c] p-6 flex flex-col items-center justify-center md:hidden"
          >
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
              <span className="font-serif text-2xl font-bold text-slate-100 tracking-wider">AIS</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 -mr-2 text-slate-400 hover:text-slate-100 transition-colors"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-8 w-full max-w-sm mt-12">
              <div className="flex flex-col gap-6 items-center w-full">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`text-3xl font-serif transition-colors cursor-pointer ${
                        isActive(link) ? "text-[#A48252]" : "text-slate-200 hover:text-[#A48252]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + NAV_LINKS.length * 0.1 }}
                className="flex flex-col gap-4 mt-8 pt-8 border-t border-slate-800 w-full"
              >
                <button
                  onClick={handleDownloadCV}
                  disabled={isDownloading}
                  className="flex items-center justify-center gap-2 px-6 py-4 w-full bg-[#A48252] hover:bg-[#8B693E] text-white font-medium transition-colors disabled:opacity-75"
                >
                  {isDownloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                  {isDownloading ? "Downloading..." : "Download Resume (PDF)"}
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
