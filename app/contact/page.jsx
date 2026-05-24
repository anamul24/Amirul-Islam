"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Mail, Linkedin, Facebook, Twitter, Download, Loader2, Send } from "lucide-react";

export function ContactSection() {
  const [isDownloading, setIsDownloading] = useState(false);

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
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#13161c] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-slate-100 mb-6">Let&apos;s Connect.</h2>
          <p className="text-slate-600 text-lg mb-12 max-w-md font-light">Available for strategic advisory roles, international law consultations, and corporate operations opportunities.</p>
          <div className="space-y-6">
            {[
              { icon: Mail, label: "Email", desc: "Connect via email", href: "mailto:contact@example.com" },
              { icon: Linkedin, label: "LinkedIn", desc: "Professional Network", href: "#" },
              { icon: Facebook, label: "Facebook", desc: "Connect on Facebook", href: "#" },
              { icon: Twitter, label: "Twitter", desc: "Connect on Twitter", href: "#" },
            ].map(({ icon: Icon, label, desc, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-[#A48252] group-hover:bg-[#A48252] group-hover:text-white transition-colors">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 uppercase tracking-widest mb-1">{label}</div>
                  <div className="text-slate-300 font-medium group-hover:text-slate-100 transition-colors">{desc}</div>
                </div>
              </a>
            ))}
            <div className="pt-8">
              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="px-6 py-3 w-fit font-medium border border-[#A48252] text-[#A48252] hover:bg-[#A48252] hover:text-white transition-colors flex items-center justify-center gap-3 disabled:opacity-75"
              >
                {isDownloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                {isDownloading ? "Downloading..." : "Download Resume (PDF)"}
              </button>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-[#1a1f2c] border border-slate-800 p-8 shadow-sm"
        >
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Message sent successfully!", { description: "I will get back to you as soon as possible." });
              e.target.reset();
            }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-2">Name</label>
              <input type="text" id="name" className="w-full bg-[#252b3b]/50 border border-slate-800 px-4 py-3 text-slate-100 focus:outline-none focus:border-[#A48252] focus:ring-1 focus:ring-[#A48252] transition-all" placeholder="Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-2">Email</label>
              <input type="email" id="email" className="w-full bg-[#252b3b]/50 border border-slate-800 px-4 py-3 text-slate-100 focus:outline-none focus:border-[#A48252] focus:ring-1 focus:ring-[#A48252] transition-all" placeholder="Email" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-600 mb-2">Message</label>
              <textarea id="message" rows={4} className="w-full bg-[#252b3b]/50 border border-slate-800 px-4 py-3 text-slate-100 focus:outline-none focus:border-[#A48252] focus:ring-1 focus:ring-[#A48252] transition-all resize-none" placeholder="Message"></textarea>
            </div>
            <button type="submit" className="w-full bg-[#A48252] hover:bg-[#8B693E] text-white font-bold py-4 px-6 flex items-center justify-center gap-2 transition-colors">
              <Send size={18} />
              Submit Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#13161c] pt-20">
      <ContactSection />
    </main>
  );
}
