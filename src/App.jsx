import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import ParticlesComponent from './components/Particles';
import { useEffect } from "react";

function App() {
  useEffect(() => {
    document.title = "Shubham | Portfolio"; // Tab name
  }, []);
  return (  
    <div className="text-white font-inter scroll-smooth">
      {/* Particles behind everything */}
      <div className="fixed inset-0 -z-10">
        <ParticlesComponent id="particles" />
      </div>
      <Navbar />
      <div className=" overflow-x-hidden">
        
        <Hero id="home" />
        <About id="about" />
        <Experience id="experience" />
        <Projects id="projects" />
        <Contact id="contact" />
        <Footer />
      </div>
      </div>
  );
}

export default App;
