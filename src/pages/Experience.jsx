// src/pages/Experience.jsx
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
        {/* Row 1: APS */}
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img src="/assets/aps.png" alt="APS" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">
            Army Public School, PRTC
          </h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Grades: 92.5%</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">2019-20</p>
        </div>

        {/* Line down to MESKK */}
        <div className="w-1 h-8 sm:h-12 bg-black"></div>

        {/* Row 2: MESKK */}
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img src="/assets/meskk.png" alt="MESKK" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">
            MES Kishora Kendra PU College
          </h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Grades: 94.67%</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">2021-22</p>
        </div>

        {/* Diverging lines from MESKK - Hidden on mobile */}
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

        {/* Row 3: BMSIT and IITM */}
        <div className="flex flex-col md:flex-row justify-between w-full max-w-4xl md:px-12  md:gap-8">
          {/* BMSIT */}
          <div className="flex flex-col items-center w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
                <img src="/assets/bmsitm.png" alt="BMSIT" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-center text-black">
                Bachelor of Engineering in CSE, BMSIT&M
              </h3>
              <p className="text-gray-800 text-sm mt-2 font-medium">CGPA: 9.32</p>
              <p className="text-blue-600 text-xs mt-1 font-semibold">2022-Present</p>
            </div>
          </div>

          {/* Mobile: Line between BMSIT and IITM */}
          <div className="md:hidden w-1 h-8 bg-black self-center"></div>

          {/* IITM */}
          <div className="flex flex-col items-center w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-56 shadow-lg border border-white/20">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
                <img src="/assets/iitm.png" alt="IITM" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg text-center text-black">
                Diploma in Data Science and Prog., IIT Madras
              </h3>
              <p className="text-gray-800 text-sm mt-2 font-medium">CGPA: 7.3</p>
              <p className="text-blue-600 text-xs mt-1 font-semibold">2022-Present</p>
            </div>
          </div>
        </div>

        {/* Converging lines to Sequoia - Hidden on mobile */}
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

        {/* Row 4: Sequoia */}
        <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl flex flex-col items-center w-full max-w-xs sm:w-64 shadow-lg border border-white/20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-300 flex items-center justify-center mb-3 overflow-hidden">
            <img src="/assets/sequoia.png" alt="Sequoia" className="w-full h-full object-cover" />
          </div>
          <h3 className="font-semibold text-base sm:text-lg text-center text-black">Intern — Sequoia</h3>
          <p className="text-gray-800 text-sm mt-2 font-medium">Frontend Developer</p>
          <p className="text-blue-600 text-xs mt-1 font-semibold">April 2025 - Present</p>
        </div>
      </div>
    </section>
  );
}