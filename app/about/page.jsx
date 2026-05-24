"use client";



import Image from "next/image";
import { motion } from "motion/react";


export function AboutSection() {
  return (
    <section id="about" className="py-32 bg-[#13161c] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#A48252]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#252b3b]/30 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative order-1"
          >
            <div className="relative aspect-[4/5] w-full max-w-[280px] md:max-w-md mx-auto lg:mx-0 group">
              <div className="absolute inset-0 bg-slate-800 translate-x-4 translate-y-4 border border-slate-700 transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-6" />
              <div className="relative w-full h-full border border-slate-700 z-10 overflow-hidden">
                <Image
                  src="/image/profile.jpeg"
                  alt="Amirul Islam"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13161c] via-[#13161c]/20 to-transparent opacity-80 z-10" />
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10 order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#A48252] uppercase tracking-widest text-sm font-semibold">
                About
              </span>
              <div className="h-px w-12 bg-[#A48252]" />
            </div>
            <div className="relative space-y-6 text-slate-400 leading-relaxed text-lg font-light">
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[#A48252]/50 via-slate-700 to-transparent -ml-8 hidden md:block" />
              <p className="text-slate-200 text-xl md:text-2xl font-normal leading-relaxed">
                Amirul Islam is a Master of Laws in International Law from South Asian University (SAU) in New Delhi, India. He holds a Bachelor of Laws with Honors from Stamford University in Bangladesh.
              </p>
              <p>
                His commitment to human rights and development is reflected in his specialized credentials, including courses in protecting children in humanitarian settings (Columbia University), economic, social, and development rights (Kathmandu School of Law), and sexual & reproductive health and rights (BRAC James P Grant School of Public Health). He has also completed a post-graduate diploma in International Law and Diplomacy from the Indian Society of International Law.
              </p>
              <p>
                Currently serving as the Senior Manager at Mpire Global Ltd, Amirul has previously contributed his expertise as a Fellow at Teach For Bangladesh and as a Lecturer of Law at Cox&apos;s Bazar International University. He has published research in international business law and authored a dissertation on defining investment under the ICSID regime.
              </p>
              <div className="pt-8 mb-4">
                <p className="text-slate-100 font-serif text-2xl font-bold tracking-wider">Amirul Islam</p>
                <p
                  className="text-[#A48252] text-4xl mt-4 opacity-80"
                  style={{ fontFamily: "'Brush Script MT', 'Caveat', 'Dancing Script', cursive", transform: "rotate(-2deg)" }}
                >
                  Amirul Islam
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#13161c] pt-20">
      <AboutSection />
    </main>
  );
}
