"use client";

import { motion } from "motion/react";
import { Building2, Calendar, MapPin } from "lucide-react";

export function ExperienceSection() {

  return (
    <section id="experience" className="py-24 bg-[#13161c]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-100 mb-6">Corporate & Organizational Leadership</h2>
          <div className="h-1 w-20 bg-[#A48252]" />
        </motion.div>
        <div className="relative mt-12 py-4">
          <div className="absolute left-[31px] lg:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 lg:-translate-x-1/2" />
          <div className="space-y-4 lg:space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="w-full lg:w-[45%] pl-12 lg:pl-0 lg:pr-12 order-2 lg:order-1 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -right-[9px] w-4 h-4 bg-[#1a1f2c] border-t border-r border-slate-800 rotate-45 hidden lg:block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block lg:hidden group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-4">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">Mpire Global Ltd.</h3>
                  </div>
                  <div className="pl-6 border-l w-full border-slate-800 space-y-8 mt-6">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Senior Manager</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Jun 2025 - Present</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> On-site | Dhaka, Bangladesh</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-slate-700 rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Legal Affairs Manager</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Mar 2024 - May 2024 · 3 mos</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> On-site | Dhaka, Bangladesh</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c]" />
              <div className="hidden lg:block w-[45%] order-3" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="hidden lg:block w-[45%] order-1" />
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c] order-2" />
              <div className="w-full lg:w-[45%] pl-12 lg:pl-12 order-3 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-6">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">Gulshan Club Limited</h3>
                  </div>
                  <div className="pl-6 border-l border-slate-800">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Assistant Manager</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Jun 2024 - Feb 2025 · 9 mos</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> Dhaka, Bangladesh</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="w-full lg:w-[45%] pl-12 lg:pl-0 lg:pr-12 order-2 lg:order-1 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -right-[9px] w-4 h-4 bg-[#1a1f2c] border-t border-r border-slate-800 rotate-45 hidden lg:block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block lg:hidden group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-6">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">My Legal Tech Limited</h3>
                  </div>
                  <div className="pl-6 border-l border-slate-800">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Chief Operating Officer</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Mar 2023 - Feb 2024 · 1 yr</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> Dhaka, Bangladesh</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c]" />
              <div className="hidden lg:block w-[45%] order-3" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="hidden lg:block w-[45%] order-1" />
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c] order-2" />
              <div className="w-full lg:w-[45%] pl-12 lg:pl-12 order-3 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-6">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">uqeel.com</h3>
                  </div>
                  <div className="pl-6 border-l border-slate-800 space-y-8 mt-6">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Legal Product Manager</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Oct 2022 - Feb 2023 · 5 mos</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-slate-700 rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Case Manager</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Sep 2021 - Sep 2022 · 1 yr 1 mo</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="w-full lg:w-[45%] pl-12 lg:pl-0 lg:pr-12 order-2 lg:order-1 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -right-[9px] w-4 h-4 bg-[#1a1f2c] border-t border-r border-slate-800 rotate-45 hidden lg:block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block lg:hidden group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-6">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">Teach For Bangladesh</h3>
                  </div>
                  <div className="pl-6 border-l border-slate-800">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Fellow</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Oct 2018 - Dec 2020 · 2 yrs 3 mos</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> Chattogram</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c]" />
              <div className="hidden lg:block w-[45%] order-3" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative flex flex-col lg:flex-row items-center justify-between w-full group"
            >
              <div className="hidden lg:block w-[45%] order-1" />
              <div className="absolute left-[26px] lg:left-1/2 w-4 h-4 rounded-full bg-[#1a1f2c] border-[3px] border-[#A48252] lg:-translate-x-1/2 top-14 lg:top-10 z-10 outline outline-4 outline-[#13161c] order-2" />
              <div className="w-full lg:w-[45%] pl-12 lg:pl-12 order-3 mt-4 lg:mt-0">
                <div className="p-8 border border-slate-800 bg-[#1a1f2c] hover:bg-[#252b3b] transition-all hover:shadow-md relative">
                  <div className="absolute top-10 -left-[9px] w-4 h-4 bg-[#1a1f2c] border-b border-l border-slate-800 rotate-45 block group-hover:bg-[#252b3b] transition-colors" />
                  <div className="flex items-center gap-3 text-[#A48252] mb-6">
                    <Building2 size={20} />
                    <h3 className="text-xl font-bold text-slate-100">Cox&apos;s Bazar International University</h3>
                  </div>
                  <div className="pl-6 border-l border-slate-800">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-[#A48252] rounded-full -left-[30px] top-1.5 ring-4 ring-[#1a1f2c]" />
                      <h4 className="text-lg font-medium text-slate-200">Lecturer Of Law</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Jul 2017 - Oct 2018 · 1 yr 4 mos</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> Cox&apos;s Bazar, Bangladesh</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#13161c] pt-20">
      <ExperienceSection />
    </main>
  );
}
