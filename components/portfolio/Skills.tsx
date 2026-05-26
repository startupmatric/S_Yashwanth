'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    category: 'Languages',
    skills: ['Python', 'JavaScript', 'C++', 'Java'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['Flask', 'FastAPI', 'React', 'Node.js', 'Express.js', 'Streamlit'],
  },
  {
    category: 'AI/ML',
    skills: ['TensorFlow', 'Scikit-learn', 'NLP', 'OpenCV', 'Model Interpretability'],
  },
  {
    category: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Tools & Infrastructure',
    skills: ['Docker', 'Git', 'RabbitMQ', 'Linux', 'REST APIs', 'Microservices'],
  },
  {
    category: 'Specializations',
    skills: ['Distributed Systems', 'Data Structures & Algorithms', 'Full-Stack Development', 'System Design'],
  },
];

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Skills & <span className="text-accent">Expertise</span>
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
          {skillCategories.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-4 sm:p-6 bg-card border border-border rounded-lg hover:border-accent transition-colors"
            >
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-accent mb-3 sm:mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {skillGroup.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    variants={skillVariants}
                    whileHover={{ scale: 1.05, y: -1 }}
                    transition={{ duration: 0.2 }}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-xs font-semibold text-foreground rounded-full border border-accent/30 hover:border-accent/60 transition-colors cursor-pointer"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
