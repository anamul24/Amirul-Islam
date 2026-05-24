"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { AboutSection } from "@/app/about/page";
import { ExpertiseSection } from "@/app/expertise/page";
import { ExperienceSection } from "@/app/experience/page";
import { PublicationsSection } from "@/app/publications/page";
import { ContactSection } from "@/app/contact/page";
import bgImage from "@/public/image/bg.jpg";

export default function Home() {
  return (
    <div className="bg-[#1a1f2c] text-slate-300">
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage}
            alt="Law and Justice Background"
            fill
            className="object-cover opacity-30 filter grayscale"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1f2c] via-[#1a1f2c]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f2c] via-transparent to-[#1a1f2c]/40" />
        </div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#A48252]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none z-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl w-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-[#A48252]" />
              <span className="text-[#A48252] uppercase tracking-widest text-sm font-semibold">
                Legal & Operations Expert
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-100 text-balance whitespace-pre-line">
              Strategic Advisor.
              <span className="block text-slate-400 hover:text-[#A48252] transition-colors duration-500 my-2">
                International Law Scholar.
              </span>
              Corporate Leader.
            </h1>
            <p className="text-lg md:text-xl text-slate-400/90 mb-10 leading-relaxed font-light max-w-2xl">
              Bridging the gap between corporate management, legal technology, and international jurisprudence.
            </p>
            <button
              onClick={() =>
                document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#A48252] text-white font-medium overflow-hidden transition-all hover:bg-[#8B693E]"
            >
              Discover My Story
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#A48252]/20 to-transparent" />
      <AboutSection />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#A48252]/20 to-transparent" />
      <ExpertiseSection />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#A48252]/20 to-transparent" />
      <ExperienceSection />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#A48252]/20 to-transparent" />
      <PublicationsSection />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#A48252]/20 to-transparent" />
      <ContactSection />
    </div>
  );
}
