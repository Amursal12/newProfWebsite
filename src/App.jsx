// src/App.jsx
import { Suspense, useMemo, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei"; // ← no Environment
import Showroom from "./components/Showroom";
import "./index.css";

// Performance optimization component
function PerformanceOptimizer() {
  const memoizedShowroom = useMemo(() => <Showroom />, []);
  return memoizedShowroom;
}

export default function App() {
  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('[class*="parallax"]');
      
      parallaxElements.forEach((element) => {
        const speed = 0.5;
        let yPos = 0;
        
        if (element.classList.contains('parallax-fast')) {
          yPos = -(scrolled * 0.8);
        } else if (element.classList.contains('parallax-medium')) {
          yPos = -(scrolled * 0.5);
        } else if (element.classList.contains('parallax-slow')) {
          yPos = -(scrolled * 0.2);
        } else if (element.classList.contains('parallax-content')) {
          yPos = -(scrolled * 0.3);
        } else if (element.classList.contains('parallax-text')) {
          yPos = -(scrolled * 0.4);
        } else if (element.classList.contains('parallax-subtitle')) {
          yPos = -(scrolled * 0.25);
        } else if (element.classList.contains('parallax-dots')) {
          yPos = -(scrolled * 0.35);
        } else if (element.classList.contains('parallax-scroll')) {
          yPos = -(scrolled * 0.1);
        }
        
        element.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-dvh bg-zinc-950 text-zinc-100">
      {/* Top nav */}
      <header className="sticky top-0 z-40 border-b border-white/20 bg-zinc-950/80 backdrop-blur-xl shadow-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
          <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent hover:from-red-400 hover:to-red-300 transition-all duration-300 cursor-pointer">
            AM · F1
          </div>
          <nav className="flex gap-6">
            <a href="#experience" className="text-white/90 hover:text-red-400 transition-all duration-300 font-semibold text-lg relative group">
              Experience
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#projects" className="text-white/90 hover:text-red-400 transition-all duration-300 font-semibold text-lg relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#leadership" className="text-white/90 hover:text-red-400 transition-all duration-300 font-semibold text-lg relative group">
              Leadership
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-white/90 hover:text-red-400 transition-all duration-300 font-semibold text-lg relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-red-400 transition-all duration-300 font-semibold text-lg relative group">
              Resume
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
        </div>
      </header>

      {/* Welcome Hero Section with Parallax */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-900/30 relative overflow-hidden">
        {/* Parallax Background Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent_50%)] parallax-slow"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.05),transparent_50%)] parallax-medium"></div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-red-500/20 rounded-full parallax-fast"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-red-500/5 rounded-full parallax-medium"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border border-red-400/30 rotate-45 parallax-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-red-600/10 rounded-full parallax-fast"></div>
        
        {/* Main Content with Parallax */}
        <div className="text-center z-10 relative px-8 parallax-content">
          <div className="inline-block mb-8 animate-fade-in">
            <span className="text-lg font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-6 py-3 rounded-full border border-red-500/20 backdrop-blur-sm">
              Welcome to my portfolio
            </span>
          </div>
          
          <h1 className="text-8xl md:text-9xl font-black mb-8 leading-none animate-slide-up parallax-text">
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent drop-shadow-2xl">
              Abdikadir
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-red-300 to-red-200 bg-clip-text text-transparent drop-shadow-2xl">
              Mursal
            </span>
          </h1>
          
          <p className="text-4xl md:text-5xl text-white/95 max-w-6xl mx-auto leading-tight font-light mb-12 animate-fade-in-delay parallax-subtitle">
            <span className="bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent">
              Product Management
            </span>
            <br />
            <span className="text-2xl md:text-3xl text-white/80 font-normal">
              Crafting innovative digital experiences
            </span>
          </p>
          
          <div className="flex justify-center space-x-3 mb-16 animate-fade-in-delay-2 parallax-dots">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
          </div>
          

        </div>
      </section>

      {/* 3D Model Section with Parallax */}
      <section className="relative bg-gradient-to-b from-zinc-950 via-zinc-950 to-red-900/25 py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="text-sm font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-4 py-2 rounded-full border border-red-500/20">
                Interactive Experience
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Explore My Work
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Rotate the 3D Ferrari to discover different aspects of my portfolio
            </p>
          </div>
          
          <div className="rounded-3xl border border-white/20 bg-black/40 shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-700">
            <div className="h-[700px] w-full relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none z-10"></div>
              <Canvas 
                dpr={[1, 1.5]} 
                gl={{ 
                  antialias: false, 
                  powerPreference: "high-performance",
                  stencil: false,
                  depth: true
                }}
                shadows
                camera={{ position: [0, 1.2, 6], fov: 45 }}
              >
                {/* Much lighter background for better car visibility */}
                <color attach="background" args={["#2a2a2a"]} />

                <Suspense
                  fallback={
                    <Html center>
                      <div className="rounded-2xl bg-white/10 backdrop-blur-md px-6 py-4 text-lg text-white border border-white/20 shadow-xl">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="font-medium">Loading Ferrari...</span>
                        </div>
                      </div>
                    </Html>
                  }
                >
                  {/* Car */}
                  <group position={[0, -0.25, 0]}>
                    <PerformanceOptimizer />
                  </group>

                  {/* Controls (rotation only) */}
                  <OrbitControls
                    enablePan={false}
                    enableZoom={false}
                    minPolarAngle={Math.PI * 0.35}
                    maxPolarAngle={Math.PI * 0.65}
                    target={[0, 0.2, 0]}
                    enableDamping={true}
                    dampingFactor={0.05}
                    rotateSpeed={0.5}
                  />
                </Suspense>
              </Canvas>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <section id="experience" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-900/30 relative overflow-hidden py-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(220,38,38,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(220,38,38,0.05),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-8 z-10 relative w-full">
          <div className="text-center mb-20">
            <div className="inline-block mb-8">
              <span className="text-lg font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-6 py-3 rounded-full border border-red-500/20 backdrop-blur-sm">
                Professional Journey
              </span>
            </div>
            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-none">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent drop-shadow-2xl">
                Front Wheel — Experience
              </span>
            </h2>
            <div className="w-40 h-1 bg-gradient-to-r from-red-500 to-red-300 mx-auto rounded-full shadow-lg"></div>
          </div>
          
          <div className="space-y-10">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Consulting IX Summer Analyst Intern</h3>
                <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">2025</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Defined product strategy and scoped system requirements for Order-to-Cash transformation for Fortune 100 tech client</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">Accenture</span>
                <span className="mx-3">•</span>
                <span>Seattle, WA</span>
                <span className="mx-3">•</span>
                <span>Jun 2025 – Aug 2025</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Product Lead | National Case Study Competition</h3>
                <span className="bg-green-500/30 text-green-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">4th Place</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Developed and pitched fintech MVP projected to improve financial literacy for 50,000+ underserved residents</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">Crowe</span>
                <span className="mx-3">•</span>
                <span>Columbus, OH</span>
                <span className="mx-3">•</span>
                <span>Feb 2025 – Mar 2025</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Machine Learning Research Assistant</h3>
                <span className="bg-blue-500/30 text-blue-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Research</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Built ML models with 35,000+ medical images, achieving 87% accuracy and reducing model training time by 60%</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">The Ohio State University</span>
                <span className="mx-3">•</span>
                <span>Columbus, OH</span>
                <span className="mx-3">•</span>
                <span>Jan 2025 – Apr 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-900/30 relative overflow-hidden py-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(220,38,38,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.05),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-8 z-10 relative w-full">
          <div className="text-center mb-20">
            <div className="inline-block mb-8">
              <span className="text-lg font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-6 py-3 rounded-full border border-red-500/20 backdrop-blur-sm">
                Innovation Portfolio
              </span>
            </div>
            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-none">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent drop-shadow-2xl">
                Hood — Projects
              </span>
            </h2>
            <div className="w-40 h-1 bg-gradient-to-r from-red-500 to-red-300 mx-auto rounded-full shadow-lg"></div>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Serenity AI: Mental Health Companion</h3>
                <span className="bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">AI/ML</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-8">Designed and delivered an AI-powered mental health chatbot with real-time sentiment analysis. Defined features using user testing and feedback, adding personalized advice modules and real-time responses. Scaled to 1,200+ users by incorporating feedback-driven features and real-time personalized advice.</p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-white/20 text-white px-4 py-2 rounded-lg text-base backdrop-blur-sm">Figma</span>
                <span className="bg-white/20 text-white px-4 py-2 rounded-lg text-base backdrop-blur-sm">OpenAI API</span>
                <span className="bg-white/20 text-white px-4 py-2 rounded-lg text-base backdrop-blur-sm">Node.js</span>
                <span className="bg-white/20 text-white px-4 py-2 rounded-lg text-base backdrop-blur-sm">React.js</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-900/30 relative overflow-hidden py-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(220,38,38,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(220,38,38,0.05),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-8 z-10 relative w-full">
          <div className="text-center mb-20">
            <div className="inline-block mb-8">
              <span className="text-lg font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-6 py-3 rounded-full border border-red-500/20 backdrop-blur-sm">
                Leadership Excellence
              </span>
            </div>
            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-none">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent drop-shadow-2xl">
                Rear Wheel — Leadership
              </span>
            </h2>
            <div className="w-40 h-1 bg-gradient-to-r from-red-500 to-red-300 mx-auto rounded-full shadow-lg"></div>
          </div>
          
          <div className="space-y-10">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">SpendWise | Founder & Product Owner (PM)</h3>
                <span className="bg-yellow-500/30 text-yellow-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Founder</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Launched a budgeting platform to help users achieve financial goals and track expenses. Defined product vision, led user research, managed backlog, and conducted release planning. Achieved $90K+ in estimated user savings through data-informed iterations and roadmap execution.</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">Columbus, OH</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Muslim Mental Health Coalition (MMHC) | Co-Founder and Treasurer</h3>
                <span className="bg-indigo-500/30 text-indigo-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Co-Founder</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Managed MMHC finances to allocate funds for mental health initiatives, workshops, and programs serving 5,000 students. Secured funding and partnerships to expand culturally relevant mental health services.</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">Columbus, OH</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10 hover:scale-[1.02]">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">National Association of Black Engineers (NSBE) | Mentor</h3>
                <span className="bg-teal-500/30 text-teal-200 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Mentor</span>
              </div>
              <p className="text-white text-xl leading-relaxed mb-6">Collaborated with peers to promote academic excellence, professional success, and positive community impact. Mentored low classmen by providing guidance on academic success, career planning, and technical skill development.</p>
              <div className="flex items-center text-white/80 text-base">
                <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">Columbus, OH</span>
                <span className="mx-3">•</span>
                <span>Sep 2023 - Present</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      <footer id="contact" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-red-900/30 relative overflow-hidden py-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.05),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-8 z-10 relative w-full">
          <div className="text-center mb-20">
            <div className="inline-block mb-8">
              <span className="text-lg font-semibold text-red-400 tracking-widest uppercase bg-red-500/10 px-6 py-3 rounded-full border border-red-500/20 backdrop-blur-sm">
                Let's Connect
              </span>
            </div>
            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-none">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-300 bg-clip-text text-transparent drop-shadow-2xl">
                Get in Touch
              </span>
            </h2>
            <div className="w-40 h-1 bg-gradient-to-r from-red-500 to-red-300 mx-auto rounded-full shadow-lg"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Built with section */}
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-8">Built with</h3>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">React</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">Vite</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">Three.js</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">React Three Fiber</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">React Three Drei</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">Tailwind CSS</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">JavaScript</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">JSX</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">GLTF/GLB</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">ESLint</span>
                <span className="bg-white/20 text-white px-6 py-3 rounded-xl text-base backdrop-blur-sm hover:bg-white/30 transition-all duration-300">PostCSS</span>
              </div>
            </div>
            
            {/* Contact section */}
            <div className="text-center md:text-right">
              <h3 className="text-3xl font-bold text-white mb-8">Contact Info</h3>
              <div className="space-y-6 text-white/90">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:border-white/40 transition-all duration-300">
                  <p className="text-xl">mursal.3@buckeyemail.osu.edu</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:border-white/40 transition-all duration-300">
                  <p className="text-xl">(614) 586-3308</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:border-white/40 transition-all duration-300">
                  <p className="text-xl">Columbus, OH</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-16 pt-8 text-center">
            <p className="text-white/80 text-lg">© {new Date().getFullYear()} Abdikadir Mursal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
