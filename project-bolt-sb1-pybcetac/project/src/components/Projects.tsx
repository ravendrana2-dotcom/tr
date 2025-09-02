import React from 'react';
import { ExternalLink, Github, Database, Shield, Zap, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Plateforme de Digitalisation FLM",
      description: "Système complet de digitalisation pour l'Église avec architecture modulaire",
      technologies: ["Symfony", "PostgreSQL", "Redis", "PHPUnit"],
      features: ["API RESTful sécurisées", "Caching Redis", "Architecture modulaire", "Tests unitaires"],
      impact: "35% réduction des processus manuels",
      icon: <Database className="w-6 h-6" />
    },
    {
      title: "Application Médicale SMUR",
      description: "Solution médicale sécurisée avec conformité GDPR et gestion des données patients",
      technologies: ["Supabase", "PostgreSQL", "TypeScript", "RLS"],
      features: ["Row-Level Security", "Edge Functions", "Conformité GDPR", "Temps réel"],
      impact: "45% réduction des temps de traitement",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "CRM Dupont COLTD",
      description: "CRM complet avec modules de gestion des clients, ventes et rapports analytiques",
      technologies: ["Symfony", "React", "Tailwind CSS", "JWT"],
      features: ["Gestion clients", "Rapports analytiques", "API sécurisées", "Intégration Salesforce"],
      impact: "50% augmentation adoption utilisateur",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "Application de Réservation d'Événements",
      description: "Plateforme complète avec système de paiement et tableau de bord administrateur",
      technologies: ["Next.js", "Supabase", "Stripe", "Firebase"],
      features: ["Paiement sécurisé", "Notifications push", "Statistiques temps réel", "Docker"],
      impact: "30% augmentation engagement utilisateur",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Plateforme E-learning",
      description: "Solution de formation en ligne avec quiz interactifs et certificats automatisés",
      technologies: ["Laravel", "Vue.js", "AWS S3", "MySQL"],
      features: ["Streaming vidéo", "Quiz interactifs", "Gamification", "SEO optimisé"],
      impact: "35% augmentation rétention utilisateurs",
      icon: <Database className="w-6 h-6" />
    },
    {
      title: "Système de Vote Électronique",
      description: "Plateforme de vote sécurisée avec cryptage AES-256 et authentification forte",
      technologies: ["Laravel", "React", "AES-256", "MySQL"],
      features: ["Cryptage AES-256", "Authentification forte", "Intégrité des résultats", "Interface sécurisée"],
      impact: "100% intégrité des votes",
      icon: <Shield className="w-6 h-6" />
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white relative overflow-hidden perspective-2000">
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl animate-morphing3D floating-element"></div>
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/5 rounded-lg blur-3xl animate-cube3D floating-element"></div>
      <div className="absolute top-1/2 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl animate-rotate3D floating-element"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transform-3d">
        <div className="text-center mb-16 animate-tiltIn3D">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-3d">
            Mes <span className="text-blue-600">Projets</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-amber-500 mx-auto mb-8 rounded-full holographic"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Portfolio de solutions innovantes développées avec passion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-3d">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 card-3d hover-3d-intense card-stack-3d"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white icon-3d shape-3d holographic">
                    {project.icon}
                  </div>
                  <div className="text-2xl font-bold text-amber-500 neon-glow animate-pulse3D">
                    {project.impact.split(' ')[0]}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors hover-tilt-3d">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-800 mb-2">Fonctionnalités clés:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-center gap-2 hover-tilt-3d">
                        <div className="w-1 h-1 bg-blue-600 rounded-full animate-pulse3D shape-3d"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-2 mb-4 stagger-3d">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors interactive-3d hover-scale-3d"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-sm font-semibold text-green-600 neon-glow">
                    {project.impact}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-bounceIn3D delay-1500">
          <div className="bg-gradient-to-r from-blue-600 to-amber-500 rounded-2xl p-8 text-white hover-lift-3d card-stack-3d holographic">
            <h3 className="text-2xl font-bold mb-4">Intéressé par mes projets ?</h3>
            <p className="mb-6 opacity-90">
              Contactez-moi pour discuter de votre prochain projet ou pour voir plus de détails
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold btn-3d interactive-3d"
            >
              Discutons ensemble
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;