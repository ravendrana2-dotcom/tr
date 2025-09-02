import React from 'react';
import { Heart, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white py-12 border-t border-slate-700 relative overflow-hidden perspective-1000">
      {/* 3D Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/10 to-amber-900/10"></div>
      <div className="absolute top-10 right-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl animate-float3D floating-element"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-amber-500/5 rounded-lg blur-2xl animate-rotate3D floating-element"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transform-3d">
        <div className="grid md:grid-cols-3 gap-8 mb-8 stagger-3d">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-blue-400 neon-glow interactive-3d">FMT</h3>
            <p className="text-slate-400 leading-relaxed">
              Développeur Full Stack passionné, créant des solutions web innovantes 
              et performantes avec les technologies les plus avancées.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <div className="space-y-2">
              {['Accueil', 'À Propos', 'Expérience', 'Compétences', 'Projets', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace('à propos', 'about').replace('expérience', 'experience').replace('compétences', 'skills').replace('accueil', 'home')}`}
                  className="block text-slate-400 hover:text-blue-400 transition-colors interactive-3d"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Technologies Principales</h4>
            <div className="flex flex-wrap gap-2 stagger-3d">
              {['React', 'Laravel', 'Symfony', 'Supabase', 'TypeScript', 'PHP'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full border border-slate-600 interactive-3d hover-scale-3d glass"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center animate-slideIn3D delay-300">
          <div className="flex items-center gap-2 text-slate-400 mb-4 md:mb-0">
            <span>Développé avec</span>
            <Heart className="w-4 h-4 text-red-400 animate-pulse3D icon-3d" />
            <span>et</span>
            <Code2 className="w-4 h-4 text-blue-400 icon-3d" />
            <span>par Fandresena Michael Tserika</span>
          </div>
          <div className="text-slate-400 text-sm">
            © 2025 Tous droits réservés
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;