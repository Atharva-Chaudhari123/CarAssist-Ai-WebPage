import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Calendar, FileText, Cloud, Mic, Download, Send, CheckCircle, Sparkles, Zap, Shield, ChevronDown, Github, Code2, Database, Layers, Globe, Linkedin, ExternalLink, Cpu, Terminal, Smartphone } from 'lucide-react';

// --- Internal Component: Spotlight Card for Features ---
const SpotlightCard = ({ children, className = "", span = "" }) => {
  const divRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 ${className} ${span}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(168, 85, 247, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

const CarAssistLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState('');
  const [scrollY, setScrollY] = useState(0);
  
  // State for 3D Tilt Effect (Hero)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // State for 3D Tilt Effect (Download Card)
  const [dlMousePos, setDlMousePos] = useState({ x: 0, y: 0 });

  // State for Magnification Effect
  const [magPos, setMagPos] = useState({ x: 0, y: 0 });
  const [isHoveringHeader, setIsHoveringHeader] = useState(false);
  const headerRef = useRef(null);
  
  // State for Navbar Sliding Pill
  const [navIndicator, setNavIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const navRefs = useRef({});

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    description: ''
  });

  const logoUrl = '/logo.png';
  const videoUrl = "https://drive.google.com/file/d/1B_gOG0y6p6sKqFSIcwmhnEnYI7DLK5n4/preview";
  const navItems = ['home', 'features', 'video', 'stack', 'download', 'contact'];

  // Tech Stack Data
  const techStackRow1 = [
    { name: "Android Studio", icon: <Code2 className="w-6 h-6" /> },
    { name: "Kotlin", icon: <Smartphone className="w-6 h-6" /> },
    { name: "Gemini 2.5 Flash", icon: <Sparkles className="w-6 h-6" /> },
    { name: "Google Workspace API", icon: <Cloud className="w-6 h-6" /> },
    { name: "OAuth 2.0", icon: <Shield className="w-6 h-6" /> },
  ];
  
  const techStackRow2 = [
    { name: "Firebase", icon: <Database className="w-6 h-6" /> },
    { name: "Jetpack Compose", icon: <Layers className="w-6 h-6" /> },
    { name: "Material Design 3", icon: <Globe className="w-6 h-6" /> },
    { name: "Java", icon: <FileText className="w-6 h-6" /> },
    { name: "REST API", icon: <Terminal className="w-6 h-6" /> },
    { name: "Voice AI", icon: <Cpu className="w-6 h-6" /> },
  ];

  // Scroll Handler
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = navItems;
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 300 && rect.bottom >= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navbar Indicator Logic
  useEffect(() => {
    const activeEl = navRefs.current[activeSection];
    if (activeEl) {
      setNavIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1
      });
    }
  }, [activeSection]);

  // Global Mouse Move for Hero Tilt
  const handleGlobalMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    setMousePos({ x, y });
  };

  // Download Section Mouse Move for Tilt
  const handleDownloadMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - card.left) / card.width) * 2 - 1;
    const y = ((e.clientY - card.top) / card.height) * 2 - 1;
    setDlMousePos({ x, y });
  };
  
  const handleDownloadMouseLeave = () => {
    setDlMousePos({ x: 0, y: 0 });
  };

  // Specific Handler for Magnification on Header
  const handleHeaderMouseMove = (e) => {
    if (headerRef.current) {
      const rect = headerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMagPos({ x, y });
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMenuOpen(false);
    }
  };

  const handleFormSubmit = async () => {
    if (!formData.fullName || !formData.email || !formData.description) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }

    setFormStatus('sending');

    try {
      const response = await fetch('https://formsubmit.co/ajax/atharvachaudhari4444@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          message: formData.description,
          _subject: 'New CarAssist AI Contact Form Submission',
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ fullName: '', email: '', description: '' });
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 3000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden selection:bg-purple-500/30">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #475569; }

        body { background: #020617; }

        /* REFINED GLASS CLASSES (Removed Borders for Nav) */
        .glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .glass-strong {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }
        
        /* NEW: Nav specific class to avoid border glitch */
        .nav-scrolled {
            background: rgba(2, 6, 23, 0.8);
            backdrop-filter: blur(20px);
            /* Intentionally no border to prevent silver flash */
            border-bottom: 1px solid rgba(255,255,255,0.05);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .glass-pill {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
        }

        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 3s ease infinite;
          background-size: 200% 200%;
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .gradient-border {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
        }

        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: gradient-shift 3s ease infinite;
          background-size: 200% 200%;
        }

        .hero-perspective { perspective: 1000px; }
        .perspective-deep { perspective: 2000px; }
        
        .animate-hologram {
          animation: hologram 6s ease-in-out infinite;
          will-change: transform, filter;
        }

        @keyframes hologram {
          0%, 100% { filter: drop-shadow(0 0 25px rgba(168, 85, 247, 0.4)); }
          50% { filter: drop-shadow(0 0 50px rgba(192, 132, 252, 0.8)); }
        }

        .marquee-3d-container {
            transform: rotateX(20deg) rotateZ(-5deg) skewX(-10deg);
            transform-style: preserve-3d;
        }

        .section-fade-mask {
           mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
           -webkit-mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
        }

        .stack-glow::before {
            content: ''; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
            width: 80%; height: 150%; background: radial-gradient(ellipse at center, rgba(124, 58, 237, 0.15), transparent 70%);
            pointer-events: none; z-index: -1;
        }

        .download-glow {
            position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
            width: 120%; height: 120%; background: radial-gradient(circle at center, rgba(168, 85, 247, 0.2), transparent 60%);
            filter: blur(40px); z-index: -1;
        }

        .animate-scroll { animation: scroll 40s linear infinite; }
        .animate-scroll-reverse { animation: scroll 40s linear infinite reverse; }
        
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .orb { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.3; animation: drift 20s ease-in-out infinite; }
        .orb-1 { width: 500px; height: 500px; background: linear-gradient(135deg, #667eea, #764ba2); top: -10%; right: -10%; animation-delay: 0s; }
        .orb-2 { width: 400px; height: 400px; background: linear-gradient(135deg, #f093fb, #f5576c); bottom: -10%; left: -10%; animation-delay: 7s; }
        .orb-3 { width: 350px; height: 350px; background: linear-gradient(135deg, #4facfe, #00f2fe); top: 50%; left: 50%; animation-delay: 14s; }

        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -50px) scale(1.1); }
          66% { transform: translate(-50px, 50px) scale(0.9); }
        }

        .scroll-indicator { animation: bounce 2s ease-in-out infinite; }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        
        .grid-floor {
            background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
            background-size: 50px 50px; transform: perspective(500px) rotateX(60deg); opacity: 0.2;
            mask-image: linear-gradient(to bottom, transparent, black, transparent);
        }

        .shine { position: relative; overflow: hidden; }
        .shine::after {
          content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
          background: linear-gradient(to bottom right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%);
          transform: rotate(45deg); animation: shine 3s ease-in-out infinite;
        }
        @keyframes shine {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
      `}</style>

      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Navigation - FIXED GLITCH (Using nav-scrolled class) */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrollY > 50 ? 'nav-scrolled py-3' : 'py-5 bg-transparent border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-grab" onClick={()=> scrollToSection('home')}>
              <img 
                src={logoUrl} 
                alt="Logo" 
                className="w-12 h-12 object-contain drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" 
              />
              <span className="text-2xl font-black gradient-text">CarAssist AI</span>
            </div>

            <div className="hidden md:flex relative p-1 rounded-full bg-white/5 backdrop-blur-sm border border-white/5">
                <div 
                    className="absolute top-1 bottom-1 glass-pill rounded-full transition-all duration-300 ease-out"
                    style={{ left: navIndicator.left, width: navIndicator.width, opacity: navIndicator.opacity }}
                />
              {navItems.map((item) => (
                <button
                  key={item}
                  ref={el => navRefs.current[item] = el}
                  onClick={() => scrollToSection(item)}
                  className={`relative z-10 px-5 py-2 rounded-full capitalize transition-colors duration-300 font-medium ${
                    activeSection === item ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="md:hidden glass p-2 rounded-lg" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden glass-strong border-t border-white/10 mt-3">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-3 capitalize text-gray-300 hover:text-white hover:glass rounded-lg"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        onMouseMove={handleGlobalMouseMove}
        className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center overflow-hidden hero-perspective"
      >
        <div className="max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center justify-center">
          <div 
            className="animate-hologram mb-0 inline-block relative z-0 transition-transform duration-100 ease-out"
            style={{ transform: `translateY(${scrollY * 0.15}px) rotateX(${mousePos.y * -15}deg) rotateY(${mousePos.x * 15}deg)` }} 
          >
            <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 rounded-full"></div>
            <img src={logoUrl} alt="CarAssist AI Logo" className="w-56 h-56 sm:w-72 sm:h-72 object-contain relative z-10" />
          </div>
          
          <div 
            className="relative z-10 flex flex-col items-center transition-transform duration-100 ease-out"
            style={{ transform: `translateY(${scrollY * 0.05}px) rotateX(${mousePos.y * -5}deg) rotateY(${mousePos.x * 5}deg)` }} 
          >
            <div 
                ref={headerRef}
                onMouseMove={handleHeaderMouseMove}
                onMouseEnter={() => setIsHoveringHeader(true)}
                onMouseLeave={() => setIsHoveringHeader(false)}
                className="relative -mt-10 mb-6 p-10 -mx-10 cursor-none" 
            >
                <h1 className="text-6xl sm:text-8xl font-black leading-tight drop-shadow-2xl">
                    <span className="gradient-text">CarAssist AI</span>
                </h1>
                <div 
                    className="absolute inset-0 pointer-events-none p-10"
                    style={{
                        maskImage: isHoveringHeader ? `radial-gradient(circle 90px at ${magPos.x}px ${magPos.y}px, black 100%, transparent 100%)` : 'none',
                        WebkitMaskImage: isHoveringHeader ? `radial-gradient(circle 90px at ${magPos.x}px ${magPos.y}px, black 100%, transparent 100%)` : 'none',
                        opacity: isHoveringHeader ? 1 : 0,
                    }}
                >
                    <h1 
                        className="text-6xl sm:text-8xl font-black leading-tight drop-shadow-2xl"
                        style={{ transform: 'scale(1.25)', transformOrigin: `${magPos.x}px ${magPos.y}px` }}
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">CarAssist AI</span>
                    </h1>
                </div>
                {isHoveringHeader && (
                    <div 
                        className="absolute pointer-events-none rounded-full border border-white/30 backdrop-blur-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_0_15px_rgba(255,255,255,0.2)]"
                        style={{
                            width: '180px', height: '180px', left: magPos.x - 90, top: magPos.y - 90,
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.05) 100%)'
                        }}
                    >
                        <div className="absolute top-4 right-4 w-6 h-3 bg-white/40 blur-md rounded-full transform rotate-45"></div>
                    </div>
                )}
            </div>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-3 max-w-3xl mx-auto font-light">
              Your Intelligent Copilot for <span className="text-purple-400 font-semibold">Android Auto</span>
            </p>
            <p className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Harness the power of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold">Google Gemini AI</span> directly on your car's display.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <button
                onClick={() => scrollToSection('download')}
                className="glass-strong px-8 py-4 rounded-full font-bold text-lg hover:scale-105 hover:bg-white/10 transition-all duration-300 shine group flex items-center gap-2"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Now
              </button>
              <a 
                href="https://github.com/Atharva-Chaudhari123/CarAssist"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 border border-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 hover:bg-slate-800 hover:border-purple-500/50 transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </div>
          </div>
          <div className="absolute bottom-4 left-0 right-0 scroll-indicator opacity-50">
            <ChevronDown className="w-6 h-6 mx-auto text-gray-500" />
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="relative py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block glass px-6 py-2 rounded-full mb-6">
              <span className="text-purple-400 font-semibold">CAPABILITIES</span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              Engineered for <span className="gradient-text">Performance</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A comprehensive suite of AI tools designed for the road.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <SpotlightCard span="md:col-span-2 md:row-span-2" className="flex flex-col justify-between h-full bg-gradient-to-br from-violet-900/20 to-purple-900/10">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-violet-500/20 flex items-center justify-center mb-6 text-violet-300">
                        <Sparkles className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Gemini AI Integrated</h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        The full power of Google Gemini 1.5 Flash at your fingertips. Ask complex queries, get navigation advice, or brainstorm ideas while keeping your eyes on the road.
                    </p>
                </div>
                <div className="h-32 w-full bg-gradient-to-t from-violet-500/10 to-transparent rounded-xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center">
                         <span className="text-sm font-mono text-violet-300 bg-black/50 px-3 py-1 rounded-full border border-violet-500/30">Gemini 1.5 Active</span>
                    </div>
                </div>
            </SpotlightCard>

            <SpotlightCard span="md:col-span-2" className="bg-gradient-to-br from-blue-900/20 to-cyan-900/10">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 text-blue-300">
                            <Mail className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Voice Mail</h3>
                        <p className="text-gray-400">Compose and read emails purely via voice commands.</p>
                    </div>
                </div>
            </SpotlightCard>

            <SpotlightCard span="md:col-span-1" className="bg-gradient-to-br from-purple-900/20 to-pink-900/10">
                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4 text-pink-300">
                    <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Calendar</h3>
                <p className="text-sm text-gray-400">Never miss a meeting.</p>
            </SpotlightCard>

            <SpotlightCard span="md:col-span-1" className="bg-gradient-to-br from-orange-900/20 to-yellow-900/10">
                 <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 text-orange-300">
                    <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Native Auto</h3>
                <p className="text-sm text-gray-400">Built for Android Auto.</p>
            </SpotlightCard>

            {/* REARRANGED: Drive and Keep are now 1 column each in Row 2, creating a 2-2-1-1-1-1 layout (No, 4 cols total width)
               Wait, 4 cols:
               Row 1: Gemini (2), Voice (2)
               Row 2: Calendar (1), Auto (1), Drive (1), Keep (1).
            */}

            <SpotlightCard span="md:col-span-1" className="bg-gradient-to-br from-emerald-900/20 to-green-900/10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-300">
                    <Cloud className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Drive AI</h3>
                <p className="text-sm text-gray-400">Summarize documents instantly.</p>
            </SpotlightCard>

            {/* FIXED: Keep is now col-span-1 to match width, vertical layout, centered content */}
            <SpotlightCard span="md:col-span-1" className="bg-gradient-to-br from-red-900/20 to-orange-900/10">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center mb-4 text-red-300">
                     <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Google Keep</h3>
                <p className="text-sm text-gray-400">Capture notes via voice.</p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="relative py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block glass px-6 py-2 rounded-full mb-6">
              <span className="text-purple-400 font-semibold">DEMO</span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              See It In <span className="gradient-text">Action</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Watch how CarAssist AI transforms your driving experience
            </p>
          </div>
          <div className="glass-strong p-2 sm:p-4 rounded-3xl">
            <div className="aspect-video bg-black/40 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl">
                <iframe src={videoUrl} className="w-full h-full rounded-2xl" allow="autoplay; fullscreen" title="CarAssist AI Demo"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 3D PERSPECTIVE TECH STACK WITH BLENDING */}
      <section id="stack" className="relative py-32 overflow-hidden perspective-deep stack-glow">
        <div className="absolute inset-0 grid-floor pointer-events-none opacity-30"></div>
        <div className="section-fade-mask py-20 relative z-10">
            <div className="max-w-7xl mx-auto mb-20 text-center">
                <h2 className="text-5xl sm:text-7xl font-black tracking-tighter mb-4 text-white drop-shadow-2xl">
                    Under The <span className="gradient-text">Hood</span>
                </h2>
                <p className="text-xl text-gray-400">Powered by the latest Google Technologies</p>
            </div>

            <div className="relative marquee-3d-container max-w-[120vw] -ml-[10vw]">
                {/* Row 1 - Moves Left */}
                <div className="flex animate-scroll hover:pause mb-12">
                    {[...techStackRow1, ...techStackRow1, ...techStackRow1, ...techStackRow1].map((tech, index) => (
                        <div key={index} className="mx-6">
                            <div className="w-64 p-6 glass-strong rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 flex items-center gap-4 transform transition-all hover:scale-105 hover:bg-purple-900/20 hover:border-purple-500/50 shadow-2xl">
                                <div className="p-3 rounded-lg bg-white/10 text-purple-300">{tech.icon}</div>
                                <span className="text-xl font-bold text-gray-200">{tech.name}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Row 2 - Moves Right */}
                <div className="flex animate-scroll-reverse hover:pause">
                    {[...techStackRow2, ...techStackRow2, ...techStackRow2, ...techStackRow2].map((tech, index) => (
                        <div key={index} className="mx-6">
                            <div className="w-64 p-6 glass-strong rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 flex items-center gap-4 transform transition-all hover:scale-105 hover:bg-blue-900/20 hover:border-blue-500/50 shadow-2xl">
                                <div className="p-3 rounded-lg bg-white/10 text-blue-300">{tech.icon}</div>
                                <span className="text-xl font-bold text-gray-200">{tech.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Download Section with 3D Card Tilt & BLENDING GLOW */}
      <section id="" className="relative py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block glass px-6 py-2 rounded-full mb-6">
            <span className="text-purple-400 font-semibold">GET STARTED</span>
          </div>
          <h2 id='download' className="text-5xl sm:text-6xl font-black mb-6">
            Ready to <span className="gradient-text">Transform</span> Your Drive?
          </h2>
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto">
            Download CarAssist AI and experience the future of in-car productivity
          </p>

          <div 
            className="perspective-deep relative max-w-lg mx-auto" 
            onMouseMove={handleDownloadMouseMove} 
            onMouseLeave={handleDownloadMouseLeave}
          >
            <div className="download-glow"></div>

            <div 
                className="glass-strong p-10 rounded-3xl shine transition-transform duration-100 ease-out shadow-2xl border border-white/10 bg-slate-900/30 relative z-10"
                style={{
                    transform: `rotateX(${dlMousePos.y * -10}deg) rotateY(${dlMousePos.x * 10}deg)`,
                }}
            >
                <div className="inline-block p-6 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 mb-8 shadow-lg shadow-purple-500/20">
                <Download className="w-16 h-16 text-purple-400" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Download for Android</h3>
                <p className="text-gray-400 mb-8 text-lg">
                Compatible with Android Auto enabled vehicles
                </p>
                <a href="https://drive.google.com/file/d/153RjCoMwK2cylQz3KNBfuAEAEK-M8vOT/view?usp=sharing">
                <button className="w-full gradient-border px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 mb-6 shadow-xl">
                Download APK
                </button>
                </a>

                <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    <span>Secure</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                <span>Version 1.0</span>
                <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                <span>Android 8.0+</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block glass px-6 py-2 rounded-full mb-6">
              <span className="text-purple-400 font-semibold">CONTACT</span>
            </div>
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
                <div className="glass-strong p-8 rounded-3xl">
                    <h3 className="text-2xl font-bold mb-2">Chat with us</h3>
                    <p className="text-gray-400 mb-8">
                        Have suggestions, feedback, or found a bug? We would love to hear from you directly.
                    </p>
                    <div className="space-y-4">
                        <a href="mailto:atharvachaudhari4444@gmail.com" className="flex items-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/50 hover:bg-white/10 transition-all group cursor-pointer">
                            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                <Mail className="w-5 h-5 text-purple-300" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Drop us an email</p>
                                <p className="text-white font-semibold">atharvachaudhari4444@gmail.com</p>
                            </div>
                        </a>
                        <a 
                            href="https://www.linkedin.com/atharva-chaudhari-628b4322a/" 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/50 hover:bg-white/10 transition-all group cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                <Linkedin className="w-5 h-5 text-blue-300" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Connect on LinkedIn</p>
                                <p className="text-white font-semibold">Atharva Chaudhari</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-500 ml-auto" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="glass-strong p-8 sm:p-10 rounded-3xl">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label className="block text-sm font-bold mb-3 text-gray-300">Full Name</label>
                    <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-5 py-4 rounded-xl glass border border-white/10 focus:outline-none focus:border-purple-500/50 transition-all text-white bg-transparent" placeholder="John Doe" />
                </div>
                <div>
                    <label className="block text-sm font-bold mb-3 text-gray-300">Email Address</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-5 py-4 rounded-xl glass border border-white/10 focus:outline-none focus:border-purple-500/50 transition-all text-white bg-transparent" placeholder="john@example.com" />
                </div>
                <div>
                    <label className="block text-sm font-bold mb-3 text-gray-300">Your Message</label>
                    <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="4" className="w-full px-5 py-4 rounded-xl glass border border-white/10 focus:outline-none focus:border-purple-500/50 transition-all resize-none text-white bg-transparent" placeholder="Tell us your thoughts..." />
                </div>
                <button onClick={handleFormSubmit} disabled={formStatus === 'sending'} className="w-full gradient-border px-10 py-5 rounded-xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed">
                    {formStatus === 'sending' ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Sending...</>) : formStatus === 'success' ? (<><CheckCircle className="w-6 h-6" />Sent!</>) : (<><Send className="w-5 h-5" />Send Message</>)}
                </button>
                </form>
            </div>
          </div>

          <div className="text-center mt-20 pt-12 border-t border-white/5">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <img src={logoUrl} alt="Logo" className="w-8 h-8 object-contain opacity-80" />
              <span className="text-2xl font-black gradient-text">CarAssist AI</span>
            </div>
            <p className="text-gray-400 mb-3 text-lg">Your intelligent copilot for every journey</p>
            <p className="text-gray-600 text-sm">© 2024 CarAssist AI. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CarAssistLanding;