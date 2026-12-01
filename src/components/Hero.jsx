import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { FaGithub, FaInstagram, FaLinkedin, FaPhone } from "react-icons/fa";
import simpsonAvatar from "../assets/simpson-avatar.png";
import myPhoto from "../assets/my-photo.png";
import { Phone } from "lucide-react";

export default function Hero() {
  const typedEl = useRef(null);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: ["Software engineer...", "Backend Developer...", "AI Enthusiast...", "Full-Stack Developer..."],
      typeSpeed: 70,
      backSpeed: 50,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlip((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const flipCardStyle = {
    transformStyle: "preserve-3d",
    transform: flip ? "rotateY(180deg)" : "rotateY(0deg)",
  };

  const backfaceStyle = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  const backSideStyle = {
    ...backfaceStyle,
    transform: "rotateY(180deg)",
  };

  const socialLinks = [
    { icon: <FaGithub size={28} />, url: "https://github.com/thakurrr-77" },
    { icon: <FaLinkedin size={28} />, url: "https://www.linkedin.com/in/shubham-thakur-101144245/" },
    { icon: <FaInstagram size={28} />, url: "https://instagram.com/" }, // Update with your Instagram URL later
  ];

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 md:px-16 py-12 md:py-0">
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        {/* Avatar - First on mobile, right on desktop */}
        <div className="flex-1 flex justify-center order-1 md:order-2">
          <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96" style={{ perspective: "1200px" }}>
            <div
              className="relative w-full h-full rounded-full transition-transform duration-1000"
              style={{
                ...flipCardStyle,
                boxShadow: "0 20px 40px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.15)",
              }}
            >
              {/* Front - Simpson */}
              <div className="absolute w-full h-full rounded-full overflow-hidden" style={backfaceStyle}>
                <img src={simpsonAvatar} alt="Simpson Avatar" className="w-full h-full object-cover" />
              </div>

              {/* Back - Your Photo */}
              <div className="absolute w-full h-full rounded-full overflow-hidden bg-[#60bcd7]" style={backSideStyle}>
                <img src={myPhoto} alt="My Photo" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* Text Content - Second on mobile, left on desktop */}
        <div className="flex-[1.5] text-center md:text-left space-y-4 order-2 md:order-1">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1F2937]">
            Hey! I am <span className="text-[#4A90E2]">SHUBHAM</span>
          </h1>
          <h2 className="mt-4 md:mt-6 font-bold text-lg sm:text-xl md:text-2xl text-[#3A78C2] font-mono min-h-[2rem]">
            <span ref={typedEl}></span>
          </h2>

          <p className="max-w-2xl mx-auto md:mx-0 font-medium text-[#374151] text-base sm:text-lg md:text-xl">
            Curious and driven developer exploring the intersection of technology, data, and creative problem-solving. I enjoy building intuitive and engaging digital experiences that blend functionality with meaningful impact.
          </p>

          {/* Social Icons */}
          <div className="mt-6 flex gap-3 justify-center md:justify-start">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-black text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#4A90E2] hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#4A90E2] text-white font-semibold shadow-md transition-all duration-300 hover:bg-[#357ABD]"
            >
              Contact Me
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="/assets/Shubham_resume.pdf"
              download="Shubham_Thakur_resume.pdf"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-black text-black font-semibold transition-all duration-300 hover:bg-black hover:text-white"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}