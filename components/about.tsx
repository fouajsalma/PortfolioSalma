import { Code2, Zap, Target } from 'lucide-react';
import { fadeUp } from "../animations/fadeUp";
import { motion } from "framer-motion";



export default function About() {

   return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="about-section"
    >
      
    </motion.section>
  );
  const highlights = [
    {
      icon: Code2,
      title: 'Full Stack Development',
      description: 'Building complete web applications with modern frontend frameworks and robust backend systems.',
    },
    {
      icon: Zap,
      title: 'Performance Focused',
      description: 'Creating fast, responsive applications optimized for user experience and scalability.',
    },
    {
      icon: Target,
      title: 'Problem Solver',
      description: 'Tackling complex challenges with creative solutions and best development practices.',
    },
  ];

  

  return (
    
    
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
        Graduated Full Stack Web Developer, autonomous and detail-oriented, with strong skills in front-end and back-end development as well as relational database management. Trained in SQL and PL/SQL (Oracle) with a certification obtained after a 4-month training program, I am seeking to apply my technical skills and analytical abilities in an internship or a first professional experience in web development.

            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Currently pursuing advanced SQL training while actively seeking my first professional role. I'm passionate about clean code, best practices, and creating solutions that make a real impact.
            </p>
            <div className="flex gap-4">
              <div>
                <div className="text-3xl font-bold text-accent">2+</div>
                <div className="text-sm text-muted-foreground">Years Learning</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">3+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">3</div>
                <div className="text-sm text-muted-foreground">Languages</div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-lg bg-card border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 group"
                >
                  <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
