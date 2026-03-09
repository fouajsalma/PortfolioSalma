import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/fadeUp";

export default function Projects() {

  const projects = [
    {
      title: "Internal Management System",
      description:
        "A comprehensive system for managing clients, projects, and tasks with real-time updates and team collaboration features.",
      image: "/fbbd052076dc213ac9ed51077f68e83a.jpg",
      technologies: ["Laravel", "React.js", "Tailwind CSS", "MySQL", "Scrum"],
      highlights: [
        "Full CRUD operations with Laravel",
        "Interactive dashboard",
        "Real-time project tracking"
      ],
      links: {
        github: "https://github.com/fouajsalma/gestion-projet",
        demo: "#"
      }
    },

    {
  title: "E-commerce Electronique",
  description:
    "A fully functional e-commerce platform for electronic products, featuring product catalog, shopping cart, user authentication, and checkout.",
  image: "/be.jpg",
  technologies: ["React.js", , "Tailwind CSS", "JavaScript"],
  highlights: [
    "Responsive product catalog with search and filtering",
    "Shopping cart with CRUD operations and real-time updates",
    "User authentication and secure checkout",
    "Integration of backend API with React frontend for dynamic data",
    "Optimized performance and responsive design for all devices"
  ],

      links: {
        github: "https://github.com/fouajsalma/My-Project-E-commerce",
        demo: "#"
      }
    },

    {
      title: "Database Design & Optimization",
      description:
        "Designed and optimized relational database schemas with complex relationships and efficient queries.",
      image: "/dd2493f25e71be1c2b2ecb2f6111acff.jpg",
      technologies: ["MySQL", "PostgreSQL", "SQL", "Data Modeling"],
      highlights: [
        "Normalized database design",
        "Query optimization",
        "Data integrity"
      ],
      links: {
        demo: "#"
      }
    }
  ];

  return (

    <motion.section
      id="projects"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="py-24 relative overflow-hidden"
    >

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-bold mb-4"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-muted-foreground mb-12 max-w-2xl"
        >
          Explore some of my recent projects that showcase my skills and experience in full stack development.
        </motion.p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project, i) => (

            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-lg overflow-hidden bg-card border border-border hover:border-accent/50 transition-all duration-300"
            >

              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-4 space-y-1">
                  {project.highlights.map((highlight, j) => (

                    <div
                      key={j}
                      className="text-xs text-muted-foreground flex items-center gap-2"
                    >

                      <div className="w-1 h-1 rounded-full bg-accent"></div>

                      {highlight}

                    </div>

                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">

                  {project.technologies.slice(0, 3).map((tech) => (

                    <span
                      key={tech}
                      className="px-2 py-1 rounded text-xs bg-accent/10 text-accent border border-accent/30"
                    >
                      {tech}
                    </span>

                  ))}

                  {project.technologies.length > 3 && (

                    <span className="px-2 py-1 rounded text-xs bg-accent/10 text-accent border border-accent/30">
                      +{project.technologies.length - 3}
                    </span>

                  )}

                </div>

                {/* Links */}
                <div className="flex gap-3">

                  {project.links.github && (

                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors duration-300 text-sm font-medium"
                    >

                      <Github size={16} />

                      Code

                    </a>

                  )}

                  {project.links.demo && (

                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent hover:text-white transition-colors duration-300 text-sm font-medium"
                    >

                      <ExternalLink size={16} />

                      Demo

                    </a>

                  )}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.section>

  );
}