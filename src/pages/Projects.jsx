"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WobbleCard } from "../components/ui/wobble-card";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "CareCrypt: Decentralized Medical Insurance App",
    shortDesc: "Blockchain + AI powered healthcare insurance solution.",
    images: ["/assets/carecrypt.png"],
    tech: ["HyperLedger Fabric", "Node.js", "IPFS", "ML"],
    status: "Work in progress",
    description: `CareCrypt is an end-to-end healthcare–insurance platform combining React/Tailwind frontend with a blockchain back-end using smart contracts, IPFS-backed storage, and AI-based fraud detection. It provides decentralized identity management, consent-driven data sharing, and tamper-proof audit trails.`,
  },
  {
    title: "Nyaya-Deep: Revolutionizing Legal Research",
    shortDesc: "RAG-powered real-time Indian legal case retrieval tool.",
    images: [
      "/assets/nyaya0.png",
      "/assets/nyaya1.png",
      "/assets/nyaya2.png",
      "/assets/nyaya3.png",
    ],
    tech: ["Python", "BeautifulSoup", "LLMs", "RAG", "Streamlit"],
    link: "https://nyaya-deep.streamlit.app/",
    description: `Nyaya-Deep leverages GPT-4 embeddings and Indian Kanoon API for real-time retrieval and summarization of case laws, simplifying legal research for everyone.`,
  },
  {
    title: "Utsaha Vaibhava Website (College Fest)",
    shortDesc: "Fest website with 1000+ registrations and event coordination.",
    images: ["/assets/uv-25-1.png", "/assets/uv-25-2.png", "/assets/uv-25-3.png", "/assets/uv-25-4.png"],
    tech: ["React", "Tailwind CSS", "VantaJS", "JavaScript", "Vercel"],
    link: "https://uv-25-test.vercel.app/",
    description: `Developed a full-featured college fest platform with real-time event registration, announcements, and participant analytics.`,
  },
  {
    title: "LeetLens: Technical Interview Insights",
    shortDesc:
      "Platform for targeted interview preparation using data analysis.",
    images: ["/assets/leetlens-1.png", "/assets/leetlens-2.png","/assets/leetlens-3.png"],
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "NumPy"],
    link: "http://leetlens.streamlit.app/",
    description: `LeetLens aggregates 1,167 questions from 200+ companies and provides visual insights into topic frequency for strategic interview preparation.`,
  },
  {
    title: "AstroShare: Space Enthusiasts Community",
    shortDesc: "Social platform for astronomy discussions and cosmic events.",
    images: ["/assets/astro1.png","/assets/astro.png" ,"/assets/astro4.png","/assets/astro2.png", "/assets/astro3.png"],
    tech: ["Python", "Flask", "HTML5", "CSS3"],
    link: "https://astroshare.onrender.com/",
    description: `AstroShare lets users post articles, organize cosmic events, and explore trending topics within the astronomy community. Also with two-step verification and an integrated AstroBot`,
  },
  {
    title: "Dynamic Ambulance Dispatch System",
    shortDesc: "Smart route optimization for emergency response.",
    images: ["/assets/dyn.png"],
    tech: ["C", "Floyd-Warshall", "Dijkstra"],
    link: "https://github.com/Shahid6174/DynamicAmbulence/tree/main/Project_ambu",
    description: `Implements graph algorithms to calculate optimal routes between hospitals and emergency sites for efficient ambulance allocation.`,
  },
  {
    "title": "QBC (Quiz-Based Challenge)",
    "shortDesc": "A web app designed to boost learning through structured, subject- and chapter-wise quizzes with analytics and an anti-cheat environment.",
    "images": ["/assets/qbc_1.png", "/assets/qbc_2.png", "/assets/qbc_3.png"],
    "tech": ["Python", "Flask", "SQLAlchemy", "SQLite", "Bootstrap 5", "Chart.js", "Flask-Login", "Flask-Mailman", "HTML", "CSS", "JS"],
    "link": "https://github.com/Shahid6174/QBC",
    "description": "Structured quizzes with analytics and an anti-cheat environment. Users track progress while admins manage content. Open for IEEESoc open-source contributions."
  },
  {
    "title": "Image Iguana",
    "shortDesc": "A sleek and powerful image processing tool built for effortless editing and management with an intuitive interface.",
    "images": ["/assets/imageiguana.png"],
    "tech": ["Python", "PyQt / Tkinter", "Pillow / OpenCV", "Cross-platform (Windows, macOS, Linux)"],
    "link": "https://github.com/yourusername/image-iguana",
    "description": "Intuitive image editor with crop, resize, filters, and batch processing. Cross-platform and user-friendly. Open for IEEESoc open-source contributions."
  },
  {
    "title": "Smile Capture",
    "shortDesc": "A web application that captures your photo when you smile, built using Flask and OpenCV with real-time face and smile detection.",
    "images": ["/assets/smile.png"], 
    "tech": ["Python", "Flask", "OpenCV", "HTML", "CSS", "JavaScript"],
    "link": "https://github.com/yourusername/smile-capture",
    "description": "Captures photos automatically when a genuine smile is detected using real-time face and smile detection. Each session gets a unique code. Open for IEEESoc open-source contributions."
  }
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
    <section id="projects" className="py-20 px-6 min-h-screen">
      <h2 className="text-5xl md:text-6xl font-bold text-[#1F2937] text-center mb-12">
        Projects
      </h2>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {projects.map((p, i) => (
          <div
            key={i}
            onClick={() => {
              setSelected(p);
              setImageIndex(0);
            }}
            className="cursor-pointer"
          >
            <WobbleCard
              containerClassName={`${
                i % 3 === 0 ? "lg:col-span-2" : "col-span-1"
              } h-[280px] overflow-hidden rounded-2xl shadow-lg`}
            >
              {/* Image Section - Top Half */}
              <motion.div
                className="absolute inset-0 top-0 h-1/2 bg-cover bg-center"
                style={{ backgroundImage: `url(${p.images[0]})` }}
                animate={{ rotate: [0, 1, -1, 1, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Text Section - Bottom Half (stable) */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-black/80 backdrop-blur-sm p-4 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-white truncate">
                  {p.title}
                </h3>
                <p className="mt-1 text-neutral-200 text-sm line-clamp-2">
                  {p.shortDesc}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.tech.slice(0, 3).map((t, j) => (
                    <span
                      key={j}
                      className="bg-white/20 text-white text-xs px-2 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </WobbleCard>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-[#121212] rounded-3xl shadow-2xl p-8 max-w-3xl w-full text-white overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 text-gray-300 hover:text-white cursor-pointer"
                onClick={() => setSelected(null)}
              >
                <X size={28} />
              </button>

              {/* Image Carousel */}
              <div className="relative w-full h-[260px] bg-gray-800 rounded-xl overflow-hidden mt-4 mb-4 ">
                {selected.images && selected.images.length > 0 && (
                  <img
                    src={selected.images[imageIndex]}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {selected.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full cursor-pointer text-white"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full cursor-pointer text-white"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              {/* Text Details */}
              <h3 className="text-2xl font-semibold text-center">
                {selected.title}
              </h3>

              {selected.status && (
                <p className="text-sm text-yellow-400 text-center mt-1">
                  {selected.status}
                </p>
              )}

              <p className="text-neutral-300 mt-4 text-center">
                {selected.description}
              </p>

              {/* Tech stack */}
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                {selected.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-4 py-1 rounded-full text-sm #4A90E2/50 border border-blue-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Visit link */}
              {selected.link && (
                <div className="text-center mt-8">
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-[#2563EB] to-[#1E40AF] text-white px-6 py-2 rounded-full hover:scale-105 transition"
                  >
                    Visit Project →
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
