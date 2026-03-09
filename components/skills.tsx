'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeUp";

export default function Skills() {

  const [hoveredIndex, setHoveredIndex] = useState(null);

  const categories = [
    {
      name: "Frontend",
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
      color: "from-accent to-blue-500"
    },
    {
      name: "Backend",
      skills: ["Laravel", "PHP", "REST APIs", "Python(Django)", "Authentication"],
      color: "from-blue-500 to-purple-500"
    },
    {
      name: "Databases",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "Data Modeling"],
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Tools & Methods",
      skills: ["Git/GitHub", "Jira", "Scrum", "VS Code", "Agile Development"],
      color: "from-pink-500 to-accent"
    },
    {
      name: "Languages",
      skills: ["Français", "English", "Arabe"],
      color: "from-accent to-green-500"
    }
  ];

  return (

    <motion.section
      id="skills"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="py-24 relative overflow-hidden"
    >

      {/* Background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl opacity-40 animate-pulse" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.h2
          variants={fadeUp}
          className="text-4xl font-bold mb-4"
        >
          Skills & Expertise
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-muted-foreground mb-12 max-w-2xl"
        >
          A comprehensive toolkit for building modern web applications from frontend to backend.
        </motion.p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category, i) => (

            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.04, y: -5 }}
              transition={{ duration: 0.3 }}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >

              {/* Hover gradient */}
              <div
                className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${category.color}`}
              />

              <div className="relative p-6 rounded-lg bg-card border border-border group-hover:border-accent/50 transition-all duration-300 h-full">

                {/* Category title */}
                <div
                  className={`inline-block px-3 py-1 rounded-full mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent font-semibold text-sm`}
                >
                  {category.name}
                </div>

                {/* Skills list */}
                <div className="space-y-2">

                  {category.skills.map((skill, j) => (

                    <div
                      key={j}
                      className="flex items-center gap-2 group/skill"
                    >

                      <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover/skill:scale-150 transition-transform duration-300" />

                      <span className="text-foreground group-hover/skill:text-accent transition-colors duration-300">
                        {skill}
                      </span>

                    </div>

                  ))}

                </div>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow:
                      hoveredIndex === i
                        ? "0 0 20px rgba(0, 217, 255, 0.3)"
                        : "none"
                  }}
                />

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.section>

  );
}