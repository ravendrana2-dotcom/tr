import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Développeur Web Full Stack",
      company: "FLM Ankazobe",
      period: "2024 – Présent",
      location: "Antananarivo, Madagascar",
      achievements: [
        "Pilotage du développement d'une plateforme de digitalisation pour l'Église",
        "Conception d'API RESTful sécurisées avec amélioration des performances de 25%",
        "Refonte de bases de code legacy, réduisant la dette technique de 40%",
        "Conseil stratégique avec 98% des projets livrés dans les délais"
      ],
      technologies: ["Symfony", "PostgreSQL", "Redis", "PHPUnit"]
    },
    {
      title: "Développeur Web Front-End",
      company: "Vteam's",
      period: "2023 – 2024",
      location: "Fianarantsoa, Madagascar",
      achievements: [
        "Développement d'une application web stratégique pour le marketing",
        "Optimisation des temps de réponse des requêtes de 20%",
        "Réduction des erreurs utilisateur de 18% grâce aux validations temps réel",
        "Couverture de test de 85% avec Jest et Cypress"
      ],
      technologies: ["Angular", "TypeScript", "RxJS", "Jest", "Cypress"]
    },
    {
      title: "Développeur Supabase",
      company: "SMUR de Pontoise",
      period: "2025 – Présent",
      location: "Remote, France",
      achievements: [
        "Application médicale avec conformité GDPR",
        "Réduction des temps de traitement des données de 45%",
        "Amélioration de l'efficacité opérationnelle de 30%",
        "Intégration TypeScript pour une interface sécurisée"
      ],
      technologies: ["Supabase", "PostgreSQL", "TypeScript", "Edge Functions"]
    },
    {
      title: "Développeur CRM",
      company: "Dupont COLTD",
      period: "Février 2024 – Présent",
      location: "Remote, Maurice",
      achievements: [
        "CRM sur mesure avec modules complets de gestion",
        "Augmentation de l'adoption utilisateur de 50%",
        "API sécurisées avec intégration Salesforce",
        "Réduction du temps de génération de rapports de 60%"
      ],
      technologies: ["Symfony", "React", "Tailwind CSS", "JWT", "Python"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50 relative overflow-hidden perspective-2000">
      {/* 3D Background Elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-morphing3D floating-element"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-400/5 rounded-lg blur-3xl animate-cube3D floating-element"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 transform-3d">
        <div className="text-center mb-16 animate-tiltIn3D">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-3d">
            Mon <span className="text-blue-600">Expérience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-amber-500 mx-auto mb-8 rounded-full holographic"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Un parcours riche en défis techniques et en innovations
          </p>
        </div>

        <div className="relative timeline-3d">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-1 bg-gradient-to-b from-blue-600 to-amber-500 h-full rounded-full holographic"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } ${index % 2 === 0 ? 'animate-slideIn3D' : 'animate-slideInRight3D'}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10 animate-pulse3D shape-3d"></div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 card-3d hover-lift-3d card-stack-3d">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2 hover-tilt-3d">
                          <Briefcase size={16} />
                          {exp.company}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600 hover-tilt-3d">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0 animate-pulse3D shape-3d"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-200 interactive-3d hover-scale-3d"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;