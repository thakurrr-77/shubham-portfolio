"use client";

import { motion } from "framer-motion";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";

export default function About() {
  const containerContents = [
    "Hi, I’m Mohammed Shahid — a Computer Science & Engineering student at BMS Institute of Technology & Management, currently pursuing a Diploma in Data Science and Programming from IIT Madras. I’m passionate about building impactful solutions at the intersection of data analytics, machine learning, and software engineering.",
    "Currently, I’m interning as a Frontend Developer at Sequoia, where I work with React, Redux, and TypeScript to create scalable, user-friendly interfaces and dashboards. I have pushed thousands of lines of production code, fixed numerous bugs, and optimized components for better performance, contributing to smooth and efficient user experiences.",
    "Beyond work, I enjoy turning ideas into projects — from Nyaya-Deep, a legal research tool powered by Retrieval-Augmented Generation, to Leet-Lens, an interview prep platform that helps learners practice effectively. I’ve also built AstroShare, a community space for pop culture enthusiasts, and a Dynamic Ambulance Dispatch System using graph algorithms for smart emergency response.",
    "With a strong foundation in Java, Python, JavaScript/TypeScript, SQL, and ML libraries like Pandas, NumPy, and Scikit-Learn, I love solving real-world problems through technology. Outside coding, you’ll find me exploring pop culture, mentoring peers, or contributing to hackathons and community initiatives."
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-start px-6 py-20"
    >
      {/* Heading */}
      <h2 className="text-5xl md:text-6xl font-bold text-[#1F2937] text-center mb-12">
        About Me
      </h2>

      {/* Main Columns */}
      <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6 items-stretch">
        {/* Canvas Column */}
        <div className="w-full md:w-[400px] flex justify-center items-center order-0 md:order-1 mb-6 md:mb-0">
          <PixelatedCanvas
            src='/assets/canvas-left.jpg'
            width={400}
            height={600}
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
            className="w-full max-w-full h-auto rounded-xl border border-neutral-700 shadow-lg"
          />
        </div>

        {/* Grid Column */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 order-1 md:order-2">
          {containerContents.map((para, idx) => (
            <motion.div
              key={idx}
              className="p-4 md:p-6 bg-black/2 rounded-xl backdrop-blur-sm shadow-lg cursor-pointer flex items-start justify-center"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-[#374151] text-base md:text-lg leading-relaxed text-center">
                {para.split(/(Mohammed Shahid|BMS Institute of Technology & Management|IIT Madras|Sequoia|Nyaya-Deep|Leet-Lens|AstroShare|Dynamic Ambulance Dispatch System)/g).map((part, i) => {
                  const highlights = ["Mohammed Shahid","BMS Institute of Technology & Management","IIT Madras","Sequoia","Nyaya-Deep","Leet-Lens","AstroShare","Dynamic Ambulance Dispatch System"];
                  if (highlights.includes(part)) return <span key={i} className="text-[#4A90E2] font-medium">{part}</span>;
                  return part;
                })}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
