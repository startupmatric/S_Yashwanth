'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    title: 'Founder & Full-Stack Developer',
    company: 'Startup Metric',
    period: 'Jan 2025 – Present',
    description:
      'Architected and shipped a role-based networking platform connecting 100+ entrepreneurs, investors, and mentors. Reduced page load latency by 30% via optimized database queries and caching. Scaled startup community to 400+ participants through structured networking events.',
    skills: ['Flask', 'MySQL', 'React', 'Product Strategy'],
  },
  {
    id: 2,
    title: 'Team Lead — ML Research Engineer',
    company: 'DeepRead.ai',
    period: 'Jun 2025 – Oct 2025',
    description:
      'Engineered multi-head attention heatmap visualizations for T5 and mBART transformer models. Built interactive Streamlit dashboard reducing model inspection time by 35%. Led cross-functional team of 4 engineers delivering all milestones on schedule.',
    skills: ['TensorFlow', 'Streamlit', 'NLP', 'Python'],
  },
  {
    id: 3,
    title: 'Backend Engineer',
    company: 'ShopVerse',
    period: 'Aug 2024 – Jan 2025',
    description:
      'Designed and deployed 5 independent microservices using FastAPI and MongoDB achieving 99.5% uptime. Implemented JWT authentication and RabbitMQ message queues, cutting average order-processing latency by 25%. Containerized all services with Docker enabling one-command local setup.',
    skills: ['FastAPI', 'MongoDB', 'Docker', 'RabbitMQ'],
  },
];

export function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="experience" className="py-16 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Work <span className="text-accent">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 sm:space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative pl-6 sm:pl-8 pb-6 sm:pb-8 border-l-2 border-accent last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 bg-accent rounded-full border-4 border-background"></div>

              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 sm:gap-0 mb-2 sm:mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">{exp.title}</h3>
                    <p className="text-accent font-semibold text-sm sm:text-base">{exp.company}</p>
                  </div>
                  <span className="text-muted-foreground text-xs sm:text-sm md:text-base whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground mb-3 sm:mb-4 leading-relaxed">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 bg-muted text-xs font-medium text-accent rounded-full border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
