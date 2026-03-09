import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [

     {
      role: 'Database Developer Intern',
      company: 'Proximiti',
      location: 'Casablanca',
      period: 'Octobre 2025 -  Février 2026',
      description:
        'Designed and developed a relational database system with SQL and PL/SQL, covering the full database development lifecycle from analysis to implementation.',
      highlights: [
        'Analyzed system requirements and designed database architecture',
        'Created UML class diagrams to model entities and relationships',
        'Developed SQL scripts for tables, constraints, and relationships',
        'Implemented stored procedures, functions, and triggers using PL/SQL',
        'Tested and optimized queries to improve database performance',
      ],
      skills: ['SQL', 'PL/SQL', 'Oracle', 'Database Design', 'UML'],
    },
  
    {
      role: 'Full Stack Developer Intern',
      company: 'Agence Omniscient',
      location: 'Casablanca',
      period: 'March 2025 - Present',
      description:
        'Developing a comprehensive internal management system for clients, projects, and tasks using modern technologies.',
      highlights: [
        'Built backend with Laravel (CRUD operations, relationships, validation)',
        'Created responsive frontend interfaces with React.js and Tailwind CSS',
        'Implemented modern dashboard with real-time features',
        'Managed project using Scrum methodology with Jira',
      ],
      skills: ['Laravel', 'React.js', 'Tailwind CSS', 'MySQL', 'Git'],
    },
    {
      role: 'Web Developer Intern',
      company: 'AI Digital',
      location: 'Casablanca',
      period: 'July 2024 - August 2024',
      description:
        'Collaborated on a web application development project with focus on responsive design and interactive components.',
      highlights: [
        'Developed responsive interfaces using React.js',
        'Integrated interactive components with dynamic filtering and forms',
        'Consumed external APIs and managed state with React hooks',
        'Version controlled code with Git/GitHub and tracked tasks via Jira',
      ],
      skills: ['React.js', 'API Integration', 'State Management', 'Git'],
    },
   ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              {/* Timeline dot and line */}
              <div className="absolute left-0 top-0 w-6 h-6 bg-accent rounded-full border-4 border-background -translate-x-9 mt-1 shadow-lg shadow-accent/50" />
              {i !== experiences.length - 1 && (
                <div className="absolute left-0 top-10 bottom-0 w-0.5 bg-gradient-to-b from-accent to-transparent -translate-x-8" />
              )}

              <div className="p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    {exp.location}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, j) => (
                      <li key={j} className="flex gap-3 text-sm text-muted-foreground">
                        <ChevronRight size={16} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}