'use client';

import { GraduationCap, BookOpen, Award } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
  icon: React.ReactNode;
  skills?: string[];
}

export default function Education() {
  const educationData: EducationItem[] = [


     {
      degree: 'Formation SQL & PL/SQL',
      institution: 'JobInTech & Supemir',
      period: '2025 – 2026',
      description: 'Formation spécialisée en bases de données SQL et PL/SQL avec focus sur l\'optimisation des requêtes et la gestion des données.',
      icon: <BookOpen className="w-6 h-6" />,
      skills: ['SQL', 'PL/SQL', 'Database Design', 'Query Optimization'],
    },
    {
      degree: 'Diplôme en Développement Digital Full Stack',
      institution: 'Institut Spécialisé de Formation en Offshoring – Casablanca',
      period: '2023 – 2025',
      description: 'Formation complète en développement web full stack avec expertise en technologies modernes et méthodologies agiles.',
      icon: <GraduationCap className="w-4 h-6" />,
      skills: ['React', 'Laravel', 'PHP', 'SQL (MySQL , PostgreSQL)','NoSQL( MongoDB)' ,'JavaScript', 'Web Design' , 'Python','HTML5 & CSS3'],
    },
   
    {
      degree: 'Baccalauréat Sciences Physiques',
      institution: 'Lycée Hassan II',
      period: '2022 – 2023',
      description: 'Baccalauréat scientifique avec spécialisation en sciences physiques, fondation académique solide en mathématiques et sciences.',
      icon: <Award className="w-6 h-6" />,
      skills: ['Mathematics', 'Physics', 'Chemistry', 'Critical Thinking'],
    },
  ];

  return (
    <section id="education" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium">
              Parcours Académique
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Éducation & Formation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Mon parcours académique et formations spécialisées en développement et bases de données.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8 relative">
          {/* Vertical timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-blue-500 to-purple-500 md:w-1 md:h-full md:transform md:translate-x-0" 
               style={{
                 background: 'linear-gradient(to bottom, #00d9ff, #6366f1, #8b5cf6)',
                 left: '24px',
               }}>
          </div>

          {/* Timeline Items */}
          {educationData.map((item, index) => (
            <div
              key={index}
              className="animate-slide-up md:relative"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <div className="md:grid md:grid-cols-2 md:gap-8 md:items-start">
                {/* Left side (alternates) */}
                {index % 2 === 0 ? (
                  <>
                    <div className="hidden md:block text-right">
                      <div className="text-accent font-medium text-sm">{item.period}</div>
                    </div>
                    <div className="md:flex md:items-start">
                      {/* Timeline dot */}
                      <div className="absolute left-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 -translate-x-6 top-2 md:top-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center border-4 border-background shadow-lg">
                          {item.icon && <span className="text-background">{item.icon}</span>}
                        </div>
                      </div>

                      {/* Card */}
                      <div className="ml-16 md:ml-0 group">
                        <div className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
                          <h3 className="text-xl font-bold text-foreground mb-1">{item.degree}</h3>
                          <p className="text-accent font-medium text-sm mb-2">{item.institution}</p>
                          <p className="md:hidden text-accent text-sm font-medium mb-3">{item.period}</p>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            {item.description}
                          </p>

                          {/* Skills tags */}
                          {item.skills && (
                            <div className="flex flex-wrap gap-2">
                              {item.skills.map((skill, i) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/30 font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:flex md:items-start md:justify-end">
                      {/* Card */}
                      <div className="ml-16 md:ml-0 md:text-right group md:pr-8">
                        <div className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
                          <h3 className="text-xl font-bold text-foreground mb-1 md:text-right">{item.degree}</h3>
                          <p className="text-accent font-medium text-sm mb-2 md:text-right">{item.institution}</p>
                          <p className="md:hidden text-accent text-sm font-medium mb-3">{item.period}</p>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4 md:text-right">
                            {item.description}
                          </p>

                          {/* Skills tags */}
                          {item.skills && (
                            <div className="flex flex-wrap gap-2 md:justify-end">
                              {item.skills.map((skill, i) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/30 font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Timeline dot */}
                      <div className="absolute left-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 -translate-x-6 top-2 md:top-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center border-4 border-background shadow-lg">
                          {item.icon && <span className="text-background">{item.icon}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-accent font-medium text-sm">{item.period}</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 opacity-50" />
    </section>
  );
}
