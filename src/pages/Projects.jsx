"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Image as ImageIcon,
} from "lucide-react";
import dailyYatraImg from "../assets/dailyyatra.png";
import dailyYatraImg2 from "../assets/dailyyatra-2.jpg";

const projects = [
  {
    title: "DailyYatra",
    subtitle: "Trip Planning & PG Booking Platform",
    stackLabel: "MERN Stack",
    description:
      "Engineered the backend architecture for DailyYatra, a trip planning and PG accommodation booking platform built on the MERN stack. Designed to keep availability synchronized in real time while managing the complete booking lifecycle from search to reservation.",
    highlights: [
      "Real-time availability tracking across PG and stay listings",
      "End-to-end booking lifecycle management and state transitions",
      "Scalable Node.js & Express REST APIs backed by MongoDB",
    ],
    images: [dailyYatraImg, dailyYatraImg2],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    link: "https://dailyyatra.com/",
    accent: "from-sky-500/25 via-blue-600/20 to-indigo-700/25",
  },
  {
    title: "Kissan-Help",
    subtitle: "Full-Stack Agricultural Marketplace",
    stackLabel: "MERN Stack",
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

function ProjectCard({ project, index }) {
  const [imageIndex, setImageIndex] = useState(0);
  const totalImages = project.images?.length || 0;

  const nextImage = () => {
    if (totalImages > 1) {
      setImageIndex((prev) => (prev + 1) % totalImages);
    }
  };

  const prevImage = () => {
    if (totalImages > 1) {
      setImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group rounded-3xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_12px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.16)] transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Inline Image Carousel Banner */}
      <div
        className={`relative h-56 sm:h-64 w-full bg-gradient-to-br ${project.accent} bg-slate-900 overflow-hidden flex items-center justify-center`}
      >
        {/* Subtle placeholder until screenshot is available */}
        <div className="flex flex-col items-center justify-center text-center px-6 select-none">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 text-blue-200">
            <ImageIcon size={22} />
          </div>
          <p className="text-sm font-semibold tracking-wide text-white/90">
            {project.title}
          </p>
          <p className="text-xs text-slate-300/80 mt-0.5">{project.subtitle}</p>
        </div>

        {/* Active Slide Image */}
        {totalImages > 0 && (
          <img
            key={project.images[imageIndex]}
            src={project.images[imageIndex]}
            alt={`${project.title} preview ${imageIndex + 1}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500"
          />
        )}

        {/* Gradient fade at bottom of preview */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/70 to-transparent pointer-events-none" />

        {/* Top-left stack badge */}
        <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-blue-200 border border-white/15 backdrop-blur-sm">
          <Layers size={13} />
          {project.stackLabel}
        </span>

        {/* Top-right direct live demo pill */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#4A90E2] hover:bg-[#2563EB] text-white shadow-md transition-colors"
          >
            Live Demo <ArrowUpRight size={14} />
          </a>
        )}

        {/* Carousel Controls */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full cursor-pointer transition shadow-md"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full cursor-pointer transition shadow-md"
            >
              <ChevronRight size={18} />
            </button>

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-black/45 px-2.5 py-1 rounded-full backdrop-blur-sm">
              {project.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImageIndex(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === imageIndex
                      ? "w-5 bg-[#4A90E2]"
                      : "w-2 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="text-2xl font-bold text-[#1F2937]">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-[#4A90E2] mt-0.5">
            {project.subtitle}
          </p>

          {/* Detailed Description */}
          <p className="mt-3 text-sm sm:text-base text-[#374151] leading-relaxed">
            {project.description}
          </p>

          {/* Key Highlights */}
          <ul className="mt-4 space-y-2">
            {project.highlights.map((item, idx) => (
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

        {/* Footer: Tech Stack + Visit Link */}
        <div className="pt-4 border-t border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="bg-blue-50 text-[#1E40AF] border border-blue-200/80 text-xs font-medium px-2.5 py-1 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A90E2] hover:text-[#2563EB] transition-colors shrink-0"
            >
              Visit Project <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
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
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
