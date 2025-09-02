import React from 'react';
import { Code2, Database, Globe, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Développement Full Stack",
      description: "Expertise complète du front-end au back-end"
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Architecture Scalable",
      description: "Conception de solutions robustes et évolutives"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Technologies Modernes",
      description: "Maîtrise des derniers frameworks et outils"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance",
      description: "Optimisation continue pour des résultats exceptionnels"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden perspective-2000">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-amber-500"></div>
      
      {/* 3D Background Elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-blue-400/5 rounded-lg blur-3xl animate-cube3D floating-element"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-amber-400/5 rounded-full blur-2xl animate-morphing3D floating-element"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 transform-3d">
        <div className="text-center mb-16 animate-tiltIn3D">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-3d">
            À Propos de <span className="text-blue-600">Moi</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-amber-500 mx-auto mb-8 rounded-full holographic"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slideIn3D">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden hover-lift-3d card-stack-3d">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 animate-rotate3D"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 animate-float3D"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Mon Parcours</h3>
                <p className="text-blue-100 leading-relaxed mb-6">
                  Développeur Full Stack polyvalent et passionné, avec une expertise approfondie dans la conception, 
                  le développement et l'optimisation d'applications web innovantes et performantes.
                </p>
                <p className="text-blue-100 leading-relaxed">
                  Expérimenté dans une vaste gamme de technologies, incluant PHP, TypeScript, Java, Python, 
                  et des frameworks comme Laravel, Symfony, Angular, React, SpringBoot, et Supabase.
                </p>
              </div>
            </div>
          </div>

          <div className="animate-slideInRight3D">
            <div className="grid gap-6">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-lg border border-slate-100 card-3d hover-tilt-3d"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white icon-3d shape-3d">
                    {highlight.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-slate-600">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center animate-bounceIn3D delay-800">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 hover-scale-3d interactive-3d">
              <div className="text-3xl font-bold text-blue-600 mb-2 neon-glow">5+</div>
              <div className="text-slate-600">Années d'Expérience</div>
            </div>
            <div className="p-6 hover-scale-3d interactive-3d">
              <div className="text-3xl font-bold text-blue-600 mb-2 neon-glow">20+</div>
              <div className="text-slate-600">Projets Réalisés</div>
            </div>
            <div className="p-6 hover-scale-3d interactive-3d">
              <div className="text-3xl font-bold text-blue-600 mb-2 neon-glow">98%</div>
              <div className="text-slate-600">Projets Livrés à Temps</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;