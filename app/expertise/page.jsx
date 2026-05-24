"use client";

import { motion } from "motion/react";
import { Briefcase, Globe, Shield, Scale } from "lucide-react";

export function ExpertiseSection() {

  return (
    <section id="expertise" className="py-24 bg-[#1a1f2c]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-100 mb-6">Core Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Specialized domains combining legal rigor with operational strategy.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "International Business Law", icon: Briefcase },
            { title: "International Law & Diplomacy", icon: Globe },
            { title: "Child Protection & Humanitarian Settings", icon: Shield },
            { title: "Corporate Governance & Legal Tech Operations", icon: Scale },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group p-8 bg-[#252b3b]/50 border border-slate-800 hover:border-[#A48252]/50 transition-colors duration-300 flex items-start gap-6 backdrop-blur-sm"
            >
              <div className="p-4 bg-[#1a1f2c] text-[#A48252] group-hover:bg-[#A48252] group-hover:text-white transition-colors duration-300">
                <item.icon size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-200 mb-2">{item.title}</h3>
                <div className="h-px w-12 bg-slate-700 group-hover:w-24 group-hover:bg-[#A48252]/50 transition-all duration-300 mt-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExpertisePage() {
  return (
    <main className="min-h-screen bg-[#1a1f2c] pt-20">
      <ExpertiseSection />
    </main>
  );
}
