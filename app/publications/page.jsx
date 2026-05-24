"use client";

import { motion } from "motion/react";
import { BookOpen, Globe, Scale, ArrowRight } from "lucide-react";

export function PublicationsSection() {

  return (
    <section id="publications" className="py-24 bg-[#1a1f2c]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-100 mb-6">Publications & Key Contributions</h2>
          <div className="h-1 w-20 bg-[#A48252]" />
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Salini Test under the ICSID Regime", desc: "Research paper presented at the ESDR Conference in Kathmandu defining investments under the ICSID framework.", icon: BookOpen },
            { title: "15th International Winter Residential School", desc: "Served as a Program Officer in Kathmandu, facilitating international dialogues.", icon: Globe },
            { title: "Debate & Mooting Advocacy", desc: "International Model United Nations participant, coordinator for the Debate and Mooting Club, and executive member of the CBIU Debating Society.", icon: Scale },
          ].map((pub, idx) => (
            <motion.a
              key={idx}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group block p-8 bg-[#252b3b]/50 border border-slate-800 hover:border-[#A48252] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300 group-hover:scale-110 text-slate-100">
                <pub.icon size={120} />
              </div>
              <pub.icon className="text-[#A48252] mb-6" size={32} />
              <h3 className="font-serif text-xl font-bold text-slate-100 mb-4 group-hover:text-[#A48252] transition-colors">{pub.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed relative z-10">{pub.desc}</p>
              <div className="mt-8 flex items-center text-xs font-semibold uppercase tracking-widest text-[#A48252] group-hover:gap-2 transition-all">
                <span>Explore</span>
                <ArrowRight size={14} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PublicationsPage() {
  return (
    <main className="min-h-screen bg-[#1a1f2c] pt-20">
      <PublicationsSection />
    </main>
  );
}
