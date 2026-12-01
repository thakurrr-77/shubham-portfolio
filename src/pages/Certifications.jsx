// src/pages/Education.jsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CardStack } from "../components/ui/card-stack";
import { OrbitingCircles } from "../components/ui/orbiting-circles";

// Certificate Cards Demo
const CARDS = [
  {
    id: 0,
    title: "Supervised Machine Learning",
    description:
      "Completed a professional ML course covering supervised learning by Andrew Ng.",
    img: "/assets/supervised.png",
  },
  {
    id: 1,
    title: "Mastering Java Fundamentals",
    description:
      "Learnt Java in-depth from this comprehensive course by Scaler.",
    img: "/assets/java.png",
  },
  {
    id: 2,
    title: "Getting Started with Python",
    description:
      "Mastered Python fundamentals from Doctor Chuck.",
    img: "/assets/progFor.png",
  },
  {
    id: 3,
    title: "Foundation Level in Data Science",
    description:
      "Built a strong foundation in mathematics, statistics, and computational thinking essential for Data Science by IITM.",
    img: "/assets/iitm-foundation.png",
  },
];

// ICONS for Orbit
const Icons = {
  gitHub: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" width="40" height="40" />,
  react: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="40" height="40" />,
  node: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" width="40" height="40" />,
  docker: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="40" height="40" />,
  postgres: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="40" height="40" />,
  js: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="40" height="40" />,
  ts: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="40" height="40" />,
  java: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" width="40" height="40" />,
  python: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="40" height="40" />,
  flask: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" width="40" height="40" />,
  c: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" width="40" height="40" />,
  redux: () => <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" width="40" height="40" />,
  numpy: () => <img src="https://raw.githubusercontent.com/numpy/numpy/main/branding/logo/primary/numpylogo.svg" width="40" height="40" />,
  pandas: () => <img src="https://raw.githubusercontent.com/pandas-dev/pandas/main/web/pandas/static/img/pandas.svg" width="40" height="40" />,
  matplotlib: () => <img src="https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg" width="40" height="40" />,
  scikit: () => <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" width="40" height="40" />,
};

export default function Certifications() {
  const [modalImg, setModalImg] = useState(null);

  return (
    <section
      id="certifications"
      className="min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 py-16 sm:py-20 overflow-hidden"
    >
      {/* Centered Title */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1F2937] text-center mb-8 sm:mb-12">
        Certifications & Skills
      </h2>

      {/* Content Row: Left (cards) + Right (orbit) */}
      <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-8 lg:gap-12 items-center justify-center">
        {/* Left: Certificates */}
        <div className="w-full lg:flex-1 flex items-center justify-center">
          <div className="h-[40rem] sm:h-[48rem] w-full max-w-md flex items-center justify-center">
            <CardStack
              items={CARDS.map((card) => ({
                id: card.id,
                content: (
                  <div className="flex flex-col items-center text-center w-full max-w-sm mx-2 sm:mx-4 px-3 sm:px-4">
                    {/* Image with blue glow and click */}
                    <div
                      className="w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-3 sm:mb-4 bg-gray-200 shadow-lg shadow-blue-500/40 cursor-pointer"
                      onClick={() => setModalImg(card.img)}
                    >
                      <img
                        src={card.img}
                        alt={card.title}
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-xl sm:text-2xl text-[#4A90E2] break-words mb-2">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-800 text-sm sm:text-base mt-1 break-words leading-snug">
                      {card.description}
                    </p>

                    {/* Optional underline */}
                    <div className="w-12 sm:w-16 h-1 bg-blue-400 rounded-full mt-2 sm:mt-3"></div>
                  </div>
                ),
              }))}
            />
          </div>
        </div>

        {/* Right: Orbiting Tech Stack */}
        <div className="w-full lg:flex-1 flex items-center justify-center mt-8 lg:mt-0 px-2">
          {/* Mobile/Tablet: Smaller orbit */}
          <div className="lg:hidden relative flex h-[340px] w-[340px] sm:h-[450px] sm:w-[450px] flex-col items-center justify-center overflow-hidden bg-white/10 rounded-3xl p-4">
            {/* Inner orbit */}
            <OrbitingCircles iconSize={50} radius={65} speed={2}>
              <Icons.js />
              <Icons.python />
              <Icons.java />
              <Icons.c />
            </OrbitingCircles>

            {/* Second orbit */}
            <OrbitingCircles iconSize={48} radius={95} reverse speed={1.5}>
              <Icons.react />
              <Icons.node />
              <Icons.flask />
              <Icons.redux />
            </OrbitingCircles>

            {/* Third orbit */}
            <OrbitingCircles iconSize={45} radius={125} speed={1.2}>
              <Icons.postgres />
              <Icons.docker />
              <Icons.gitHub />
              <Icons.ts />
            </OrbitingCircles>

            {/* Outer orbit */}
            <OrbitingCircles iconSize={42} radius={155} reverse speed={1}>
              <Icons.numpy />
              <Icons.pandas />
              <Icons.matplotlib />
              <Icons.scikit />
            </OrbitingCircles>
          </div>

          {/* Desktop: Full-size orbit */}
          <div className="hidden lg:flex relative h-[600px] w-[600px] xl:h-[700px] xl:w-[700px] flex-col items-center justify-center overflow-visible bg-white/10 rounded-3xl p-6">
            {/* Inner orbit */}
            <OrbitingCircles iconSize={90} radius={120} speed={2}>
              <Icons.js />
              <Icons.python />
              <Icons.java />
              <Icons.c />
            </OrbitingCircles>

            {/* Second orbit */}
            <OrbitingCircles iconSize={85} radius={180} reverse speed={1.5}>
              <Icons.react />
              <Icons.node />
              <Icons.flask />
              <Icons.redux />
            </OrbitingCircles>

            {/* Third orbit */}
            <OrbitingCircles iconSize={80} radius={240} speed={1.2}>
              <Icons.postgres />
              <Icons.docker />
              <Icons.gitHub />
              <Icons.ts />
            </OrbitingCircles>

            {/* Outer orbit */}
            <OrbitingCircles iconSize={75} radius={300} reverse speed={1}>
              <Icons.numpy />
              <Icons.pandas />
              <Icons.matplotlib />
              <Icons.scikit />
            </OrbitingCircles>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalImg && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 cursor-pointer p-4"
          onClick={() => setModalImg(null)}
        >
          <img
            src={modalImg}
            alt="Enlarged certificate"
            className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-2xl transform transition-transform duration-300"
          />
        </div>
      )}
    </section>
  );
}