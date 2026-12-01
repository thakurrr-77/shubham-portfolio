"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Image as ImageIcon,
} from "lucide-react";

const projects = [
  {
    title: "DailyYatra",
    subtitle: "Trip Planning & PG Booking Platform",
    stackLabel: "MERN Stack",
    shortDesc:
      "Trip planning and PG booking platform with real-time availability and booking lifecycle management.",
    description:
      "Engineered the backend architecture for DailyYatra, a trip planning and PG accommodation booking platform built on the MERN stack. Designed to keep availability synchronized in real time while managing the complete booking lifecycle from search to reservation.",
    highlights: [
      "Real-time availability tracking across PG and stay listings",
      "End-to-end booking lifecycle management and state transitions",
      "Scalable Node.js & Express REST APIs backed by MongoDB",
    ],
    images: ["/assets/dailyyatra.png"],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    link: "https://dailyyatra.com/",
    accent: "from-sky-500/25 via-blue-600/20 to-indigo-700/25",
  },
  {
    title: "Kissan-Help",
    subtitle: "Full-Stack Agricultural Marketplace",
    stackLabel: "MERN Stack",
    shortDesc:
      "Full-stack agricultural marketplace with listings, search, order management, and role-based JWT auth.",
    description:
      "Built a full-stack agricultural marketplace connecting farmers and buyers with structured listings, search, and order management. Protected platform APIs with JWT authentication and role-based access control tailored for farmers, buyers, and admins.",
    highlights: [
      "Structured produce listings, search filtering, and order management",
      "JWT-secured REST APIs with role-based access (Farmers, Buyers, Admins)",
      "Responsive React interface seamlessly integrated with Node.js & MongoDB",
    ],
    images: ["/assets/kissan-help.png"],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    link: "https://khelp.vercel.app/",
    accent: "from-emerald-500/25 via-teal-600/20 to-blue-700/25",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = () => {
    if (selected) setImageIndex((i) => (i + 1) % selected.images.length);
  };

  const prevImage = () => {
    if (selected)
      setImageIndex((i) => (i === 0 ? selected.images.length - 1 : i - 1));
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 min-h-screen">
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1F2937]">
          Projects
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
          Selected full-stack applications focused on reliable backend
          architecture, real-time workflows, and secure role-based systems.
          Click any project to inspect details or launch the live demo.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            onClick={() => {
              setSelected(p);
              setImageIndex(0);
            }}
            className="group cursor-pointer rounded-3xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_12px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.16)] transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Visual Preview Banner */}
            <div
              className={`relative h-52 sm:h-56 w-full bg-gradient-to-br ${p.accent} bg-slate-900 overflow-hidden flex items-center justify-center`}
            >
              {/* Subtle placeholder until user adds screenshot */}
              <div className="flex flex-col items-center justify-center text-center px-6 select-none">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 text-blue-200">
                  <ImageIcon size={22} />
                </div>
                <p className="text-sm font-semibold tracking-wide text-white/90">
                  {p.title}
                </p>
                <p className="text-xs text-slate-300/80 mt-0.5">
                  {p.subtitle}
                </p>
              </div>

              {/* Project Image (covers placeholder automatically when added) */}
              {p.images?.[0] && (
                <img
                  src={p.images[0]}
                  alt={`${p.title} preview`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}

              {/* Gradient fade at bottom of preview */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/70 to-transparent pointer-events-none" />

              {/* Top-left stack badge */}
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-blue-200 border border-white/15 backdrop-blur-sm">
                <Layers size={13} />
                {p.stackLabel}
              </span>

              {/* Top-right direct live demo pill */}
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#4A90E2] hover:bg-[#2563EB] text-white shadow-md transition-colors"
                >
                  Live Demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            {/* Card Content */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold text-[#1F2937] group-hover:text-[#2563EB] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm font-medium text-[#4A90E2] mt-0.5">
                      {p.subtitle}
                    </p>
                  </div>
                </div>

                {/* Detailed Description */}
                <p className="mt-3 text-sm sm:text-base text-[#374151] leading-relaxed">
                  {p.description}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-2">
                  {p.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#4B5563]"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#4A90E2] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tech Stack + Actions */}
              <div className="pt-4 border-t border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-blue-50 text-[#1E40AF] border border-blue-200/80 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#4A90E2] group-hover:translate-x-0.5 transition-transform shrink-0">
                  Details <ExternalLink size={14} />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative bg-[#111827] border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-3xl w-full text-white overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition cursor-pointer"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
              >
                <X size={22} />
              </button>

              {/* Image Carousel */}
              <div className="relative w-full h-[240px] sm:h-[280px] bg-slate-800 rounded-2xl overflow-hidden mt-3 mb-6 flex items-center justify-center border border-white/10">
                <div className="flex flex-col items-center text-gray-400">
                  <ImageIcon size={28} className="mb-2 opacity-70" />
                  <span className="text-sm font-medium">
                    {selected.title} Preview
                  </span>
                </div>
                {selected.images && selected.images.length > 0 && (
                  <img
                    src={selected.images[imageIndex]}
                    alt={selected.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                {selected.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 p-2 rounded-full cursor-pointer text-white transition"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 p-2 rounded-full cursor-pointer text-white transition"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Text Details */}
              <div className="text-center">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/30 px-3 py-1 rounded-full mb-2">
                  {selected.stackLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {selected.title}
                </h3>
                <p className="text-sm text-blue-300 mt-1">{selected.subtitle}</p>
              </div>

              <p className="text-gray-300 mt-4 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto">
                {selected.description}
              </p>

              {/* Highlights in modal */}
              {selected.highlights && (
                <ul className="mt-5 space-y-2 max-w-xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-4">
                  {selected.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-gray-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-blue-400 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech stack */}
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                {selected.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1 rounded-full text-xs sm:text-sm bg-blue-500/15 text-blue-200 border border-blue-400/30"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Visit link */}
              {selected.link && (
                <div className="text-center mt-7">
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white font-semibold px-6 py-2.5 rounded-full hover:scale-105 transition shadow-lg"
                  >
                    Visit Live Project <ExternalLink size={16} />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
