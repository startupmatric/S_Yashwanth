'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Code2, Star } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'NASA Space Apps Finalist',
    description: 'Top 10 finalist in NASA Space Apps Challenge with national ranking, demonstrating innovation in space tech solutions',
  },
  {
    icon: Users,
    title: 'Community Builder',
    description: 'Scaled startup ecosystem to 400+ active members, leading structured networking events and mentorship initiatives',
  },
  {
    icon: Code2,
    title: 'ML Research Innovation',
    description: 'Built attention visualization tools for NLP research improving researcher workflows by 50%, adopted by 3+ academic collaborators',
  },
  {
    icon: Star,
    title: 'Certified Full-Stack Developer',
    description: 'Completed certifications in Full Stack Development (MERN), AI & Machine Learning Innovator, and Data Science & Analytics',
  },
];

export function Achievements() {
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
    <section id="achievements" className="py-16 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Achievements & <span className="text-accent">Milestones</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-4 sm:gap-6"
        >
          {achievements.map((achievement, idx) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="p-4 sm:p-6 md:p-8 bg-card border border-border rounded-lg cursor-pointer group"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="mb-3 sm:mb-4 inline-block p-2 sm:p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg"
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </motion.div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3">{achievement.title}</h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">{achievement.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
