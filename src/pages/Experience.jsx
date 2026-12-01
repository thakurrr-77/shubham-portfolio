// src/pages/Experience.jsx
import chitkaraLogo from "../assets/chitkara.png";
import attackCapitalLogo from "../assets/attack-capital.png";

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 py-16 sm:py-20"
    >
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1F2937] text-center mb-12 sm:mb-16">
        Education & Experience
      </h2>

      {/* Timeline Flow */}
      <div className="relative w-full max-w-5xl flex flex-col items-center">
        {/* Row 1: APS (edit school details here) */}
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img src="/assets/aps.png" alt="APS" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">
            BRJD Public School, BRJD
          </h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Grades: 94.6%</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">2019-21</p>
        </div>

        {/* Line down to MESKK */}
        <div className="w-1 h-8 sm:h-12 bg-black"></div>

        {/* Row 2: MESKK (edit school details here)
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img src="/assets/meskk.png" alt="MESKK" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">
            MES Kishora Kendra PU College
          </h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Grades: 94.67%</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">2021-22</p>
        </div> */}

        {/* Diverging lines from Row 2 - Hidden on mobile */}
        <div className="hidden md:block relative w-full h-20 flex justify-center">
          <svg
            className="absolute top-0 left-1/2 -translate-x-1/2"
            width="600"
            height="80"
            viewBox="0 0 600 80"
            fill="none"
          >
            <path d="M300 0 L300 20 Q300 35, 285 35 L100 35 L100 80" stroke="black" strokeWidth="3" />
            <path d="M300 0 L300 20 Q300 35, 315 35 L500 35 L500 80" stroke="black" strokeWidth="3" />
          </svg>
        </div>

        {/* Mobile: Simple line */}
        <div className="md:hidden w-1 h-8 bg-black"></div>

        {/* Row 3: Chitkara University and Sequoia */}
        <div className="flex flex-col md:flex-row justify-between w-full max-w-4xl md:px-12 md:gap-8">
          {/* Chitkara University */}
          <div className="flex flex-col items-center w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center mb-3 overflow-hidden border border-gray-200">
                <img
                  src={chitkaraLogo}
                  alt="Chitkara University"
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-center text-black">
                B.E. Computer Science, Chitkara University
              </h3>
              <p className="text-gray-800 text-sm mt-2 font-medium">CGPA: 9.38</p>
              <p className="text-blue-600 text-xs mt-1 font-semibold">2022 – 2026</p>
            </div>
          </div>

          {/* Mobile: Line between Chitkara and Sequoia */}
          <div className="md:hidden w-1 h-8 bg-black self-center"></div>

          {/* Sequoia Consulting Group */}
          <div className="flex flex-col items-center w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
                <span className="text-sm font-bold text-gray-800">SQ</span>
                <img
                  src="/assets/sequoia.png"
                  alt="Sequoia Consulting Group"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-center text-black">
                Intern — Sequoia Consulting Group
              </h3>
              <p className="text-gray-800 text-sm mt-2 font-medium">Backend Developer</p>
              <p className="text-blue-600 text-xs mt-1 font-semibold">Apr 2025 – Apr 2026</p>
              <a
                href="https://tan-ivett-94.tiiny.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-xs mt-1.5 font-semibold"
              >
                Recommendation ↗
              </a>
            </div>
          </div>
        </div>

        {/* Converging lines to Attack Capital - Hidden on mobile */}
        <div className="hidden md:block relative w-full h-20 flex justify-center">
          <svg
            className="absolute top-0 left-1/2 -translate-x-1/2"
            width="600"
            height="80"
            viewBox="0 0 600 80"
            fill="none"
          >
            <path d="M100 0 L100 45 L285 45 Q300 45, 300 60 L300 80" stroke="black" strokeWidth="3" />
            <path d="M500 0 L500 45 L315 45 Q300 45, 300 60 L300 80" stroke="black" strokeWidth="3" />
          </svg>
        </div>

        {/* Mobile: Simple line */}
        <div className="md:hidden w-1 h-8 bg-black"></div>

        {/* Row 4: Attack Capital */}
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-64 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img
              src={attackCapitalLogo}
              alt="Attack Capital"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">
            Attack Capital
          </h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Full Stack Developer</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">Apr 2026 – Oct 2026</p>
        </div>
      </div>
    </section>
  );
}
