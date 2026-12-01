"use client";

import { motion } from "framer-motion";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";
import {
  User,
  Briefcase,
  Code2,
  Award,
  ExternalLink,
  MapPin,
  GraduationCap,
} from "lucide-react";

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Java", "C++", "JavaScript"],
  },
  {
    label: "Backend & AI",
    items: ["Node.js", "FastAPI", "Flask", "LangGraph", "LangChain", "MCP"],
  },
  {
    label: "Frontend & DB",
    items: ["React.js", "Next.js", "PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    label: "Cloud & Tools",
    items: ["AWS", "Docker", "Linux", "Grafana", "Cursor", "Claude Code"],
  },
];

const quickStats = [
  { value: "1.5 Yrs", label: "Experience" },
  { value: "9.38", label: "CGPA" },
  { value: "700+", label: "DSA Solved" },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 py-20"
    >
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1F2937]">
          About Me
        </h2>
        <p className="mt-3 text-base sm:text-lg text-[#4B5563]">
          Backend-focused Full Stack Developer building scalable APIs, cloud
          pipelines, and agentic AI workflows.
        </p>
      </div>

      {/* Main Columns */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-stretch">
        {/* Left: Interactive Canvas + Quick Stats */}
        <div className="w-full lg:w-[380px] shrink-0 flex flex-col items-center justify-start gap-3">
          <div className="w-full flex justify-center rounded-2xl p-2 bg-white/60 backdrop-blur-md border border-white/60 shadow-[0_12px_36px_rgba(15,23,42,0.08)]">
            <PixelatedCanvas
              src="/assets/canvas-left.png"
              width={360}
              height={540}
              cellSize={3}
              dotScale={0.9}
              shape="square"
              backgroundColor="#000000"
              dropoutStrength={0.4}
              interactive
              distortionStrength={3}
              distortionRadius={80}
              distortionMode="swirl"
              followSpeed={0.2}
              jitterStrength={4}
              jitterSpeed={4}
              sampleAverage
              tintColor="#FFFFFF"
              tintStrength={0.2}
              className="w-full max-w-[360px] h-auto rounded-xl border border-neutral-800 shadow-inner"
            />
          </div>

          {/* Stats Strip */}
          <div className="w-full grid grid-cols-3 gap-3">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 py-3 px-2 text-center shadow-sm"
              >
                <p className="text-lg sm:text-xl font-bold text-[#4A90E2]">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-[#4B5563]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 2x2 Structured Cards */}
        <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Profile & Education */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_10px_35px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_45px_rgba(74,144,226,0.16)] transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#4A90E2] flex items-center justify-center shrink-0">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">Who I Am</h3>
                  <p className="text-xs font-medium text-[#4A90E2]">
                    Background & Education
                  </p>
                </div>
              </div>
              <p className="text-[#374151] text-sm sm:text-[15px] leading-relaxed">
                Hi, I’m{" "}
                <span className="text-[#4A90E2] font-semibold">
                  Shubham Thakur
                </span>{" "}
                — a B.E. Computer Science graduate from{" "}
                <span className="text-[#4A90E2] font-medium">
                  Chitkara University
                </span>{" "}
                (2022–2026). I enjoy designing resilient backend architectures,
                full-stack platforms, and practical AI-driven systems.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200/70 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-[#1E40AF] border border-blue-200/70">
                <MapPin size={12} /> Hamirpur, HP
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-[#1E40AF] border border-blue-200/70">
                <GraduationCap size={13} /> CGPA 9.38
              </span>
            </div>
          </motion.div>

          {/* Card 2: Industry Experience */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_10px_35px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_45px_rgba(74,144,226,0.16)] transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#4A90E2] flex items-center justify-center shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">
                    Industry Experience
                  </h3>
                  <p className="text-xs font-medium text-[#4A90E2]">
                    Production Systems & Scale
                  </p>
                </div>
              </div>
              <p className="text-[#374151] text-sm sm:text-[15px] leading-relaxed">
                At{" "}
                <span className="text-[#4A90E2] font-semibold">
                  Attack Capital
                </span>{" "}
                (<span className="font-medium">Healos</span>), I built Node.js,
                Prisma, and PostgreSQL APIs, EHR integrations, AWS ingestion
                pipelines, and an AI patient receptionist. Previously at{" "}
                <span className="text-[#4A90E2] font-semibold">
                  Sequoia Consulting Group
                </span>
                , I engineered features for a customized{" "}
                <span className="text-[#4A90E2] font-medium">
                  Apache Superset
                </span>{" "}
                platform serving 2000+ organizations.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200/70 flex flex-wrap gap-2">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                99% Reliability
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                2000+ Orgs Served
              </span>
            </div>
          </motion.div>

          {/* Card 3: Technical Toolkit */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_10px_35px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_45px_rgba(74,144,226,0.16)] transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#4A90E2] flex items-center justify-center shrink-0">
                  <Code2 size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">
                    Technical Stack
                  </h3>
                  <p className="text-xs font-medium text-[#4A90E2]">
                    Backend, Full-Stack & Agentic AI
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50/90 text-[#1E40AF] border border-blue-200/70"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 4: Milestones & Recognition */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 shadow-[0_10px_35px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_45px_rgba(74,144,226,0.16)] transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#4A90E2] flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1F2937]">
                    Highlights & Recognition
                  </h3>
                  <p className="text-xs font-medium text-[#4A90E2]">
                    DSA, Projects & Endorsements
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                <li>
                  • Built full-stack MERN platforms{" "}
                  <span className="text-[#4A90E2] font-medium">DailyYatra</span>{" "}
                  and{" "}
                  <span className="text-[#4A90E2] font-medium">
                    Kissan-Help
                  </span>
                  .
                </li>
                <li>
                  • Solved{" "}
                  <span className="text-[#4A90E2] font-semibold">
                    700+ DSA problems
                  </span>{" "}
                  across LeetCode, GeeksforGeeks, and Coding Ninjas.
                </li>
                <li>
                  • Awarded{" "}
                  <span className="text-[#4A90E2] font-medium">
                    Outstanding Academic Achiever
                  </span>{" "}
                  at Chitkara University.
                </li>
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200/70">
              <a
                href="https://tan-ivett-94.tiiny.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4A90E2] hover:text-[#2563EB] transition-colors"
              >
                Read Sequoia Senior Engineering Manager Recommendation
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
