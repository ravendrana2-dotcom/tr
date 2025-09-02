import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Langages",
      skills: [
        { name: "PHP", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Java", level: 85 },
        { name: "Python", level: 80 },
        { name: "SQL", level: 90 },
        { name: "JavaScript", level: 95 }
      ]
    },
    {
      title: "Frameworks",
      skills: [
        { name: "Laravel", level: 95 },
        { name: "Symfony", level: 90 },
        { name: "React", level: 90 },
        { name: "Angular", level: 85 },
        { name: "SpringBoot", level: 80 },
        { name: "Next.js", level: 85 }
      ]
    },
    {
      title: "Bases de Données",
      skills: [
        { name: "MySQL", level: 90 },
        { name: "PostgreSQL", level: 95 },
        { name: "Supabase", level: 90 },
        { name: "MongoDB", level: 75 },
        { name: "Oracle", level: 70 },
        { name: "Redis", level: 80 }
      ]
    },
    {
      title: "Outils & DevOps",
      skills: [
        { name: "Git", level: 95 },
        { name: "Docker", level: 85 },
        { name: "AWS", level: 80 },
        { name: "GitHub Actions", level: 85 },
        { name: "Jenkins", level: 75 },
        { name: "Tailwind CSS", level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden perspective-2000 isometric-grid">
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-morphing3D floating-element"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-400/5 rounded-lg blur-3xl animate-cube3D floating-element"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transform-3d">
        <div className="text-center mb-16 animate-tiltIn3D">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-3d">
            Mes <span className="text-blue-600">Compétences</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-amber-500 mx-auto mb-8 rounded-full holographic"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Technologies maîtrisées pour créer des solutions exceptionnelles
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 stagger-3d">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 card-3d hover-lift-3d card-stack-3d"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3 hover-tilt-3d">
                <div className="w-3 h-8 bg-gradient-to-b from-blue-600 to-amber-500 rounded-full holographic shape-3d"></div>
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group hover-tilt-3d">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-700 font-medium">{skill.name}</span>
                      <span className="text-blue-600 font-semibold neon-glow">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden skill-bar-3d">
                      <div
                        className="skill-progress-3d rounded-full"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${(categoryIndex * category.skills.length + skillIndex) * 100}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-bounceIn3D delay-1200">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover-lift-3d card-stack-3d">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Méthodologies & Bonnes Pratiques</h3>
            <div className="flex flex-wrap justify-center gap-3 stagger-3d">
              {["Agile", "Scrum", "TDD", "Clean Code", "CI/CD", "GDPR", "eIDAS"].map((method, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full text-sm font-medium btn-3d interactive-3d holographic"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;