import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const fullText = 'Développeur Full Stack';
  
  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-geometric-3d perspective-2000">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-amber-500/5 parallax-layer"></div>
      
      {/* 3D Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float3D floating-element"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float3D floating-element"></div>
      <div className="absolute top-1/2 left-10 w-32 h-32 bg-blue-500/5 rounded-lg blur-2xl animate-rotate3D floating-element"></div>
      <div className="absolute top-1/4 right-10 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl animate-morphing3D floating-element"></div>
      
      {/* Parallax Mouse Effect */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          transform: `translate3d(${(mousePosition.x - 50) * 0.1}px, ${(mousePosition.y - 50) * 0.1}px, 0)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse3D"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-amber-400 rounded-full animate-pulse3D delay-500"></div>
        <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-blue-300 rounded-full animate-pulse3D delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-20 transform-3d">
        <div className="animate-bounceIn3D stagger-3d">
          <div className="mb-6">
            <div className="w-40 h-40 mx-auto mb-8 relative perspective-1000">
              <div className="w-full h-full bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-2xl hover-3d-intense shape-3d holographic">
                FMT
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full animate-pulse3D opacity-20"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full animate-rotate3D opacity-10"></div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6 text-3d-blue animate-tiltIn3D">
            Fandresena Michael
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-amber-500 neon-glow">
              Tserika
            </span>
          </h1>

          <div className="text-2xl md:text-3xl text-slate-600 mb-8 min-h-[40px] font-light animate-slideIn3D delay-300">
            <span className="border-r-2 border-blue-600 animate-blink pr-1">
              {displayText}
            </span>
          </div>

          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed animate-slideInRight3D delay-500">
            Développeur polyvalent et passionné avec une expertise approfondie dans la conception, 
            le développement et l'optimisation d'applications web innovantes et performantes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-bounceIn3D delay-700">
            <a
              href="mailto:mitsetra@gmail.com"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg btn-3d interactive-3d shadow-lg"
            >
              <Mail size={20} />
              Me Contacter
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur text-slate-700 px-6 py-3 rounded-lg border border-slate-300 btn-3d interactive-3d glass"
            >
              Voir mes Projets
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-slate-600 animate-slideIn3D delay-1000 stagger-3d">
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span className="text-sm">mitsetra@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span className="text-sm">+261 33 25 71 300</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span className="text-sm">Madagascar</span>
            </div>
            <a
              href="https://www.linkedin.com/in/fandresena-michael-tserika-38391b27b"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-600 transition-colors interactive-3d"
            >
              <Linkedin size={16} />
              <span className="text-sm">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float3D">
          <ChevronDown size={32} className="text-slate-400" />
        </div>
        
        {/* 3D Particles */}
        <div className="particles-3d">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;