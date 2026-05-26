'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'CardClash Royale',
    description:
      'Adaptive puzzle-combat game featuring an ML-based AI engine that dynamically adjusts puzzle complexity based on real-time player performance metrics. Integrated Firebase for live leaderboards and cross-platform builds via Unity.',
    image: 'bg-gradient-to-br from-purple-500 to-pink-500',
    technologies: ['Unity', 'Python', 'Firebase', 'ML'],
    github: 'https://github.com/startupmatric',
    live: 'https://github.com/startupmatric',
  },
  {
    id: 2,
    title: 'Startup Metric Platform',
    description:
      'Role-based networking platform connecting entrepreneurs, investors, and mentors. Features personalized dashboards, optimized database queries, and structured mentorship initiatives. Scaled to 400+ active members.',
    image: 'bg-gradient-to-br from-cyan-500 to-blue-500',
    technologies: ['Flask', 'MySQL', 'React', 'Caching'],
    github: 'https://github.com/startupmatric',
    live: 'https://github.com/startupmatric',
  },
  {
    id: 3,
    title: 'ShopVerse Microservices',
    description:
      'Production-grade e-commerce backend with 5 independent microservices. Achieved 99.5% uptime with JWT authentication, RabbitMQ message queues, and Docker containerization. Reduced order-processing latency by 25%.',
    image: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    technologies: ['FastAPI', 'MongoDB', 'Docker', 'RabbitMQ'],
    github: 'https://github.com/startupmatric',
    live: 'https://github.com/startupmatric',
  },
];

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="projects" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group cursor-pointer"
            >
              {/* Project Image */}
              <div className={`h-32 sm:h-40 md:h-48 ${project.image} relative overflow-hidden`}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full"
                />
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-muted text-xs font-medium text-accent rounded border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 sm:gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-xs sm:text-sm font-medium"
                  >
                    <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-accent text-background rounded-lg hover:bg-accent/90 transition-colors text-xs sm:text-sm font-medium"
                  >
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Live</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
