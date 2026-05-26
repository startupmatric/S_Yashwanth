'use client';

import { motion } from 'framer-motion';

export function About() {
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
    <section id="about" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center"
        >
          <motion.div
            variants={itemVariants}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              NASA Space Apps top-10 finalist and community builder who thrives on bridging the gap between cutting-edge research and practical applications. When I&apos;m not shipping features, you&apos;ll find me mentoring engineers, exploring new AI/ML techniques, or architecting systems that scale.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="space-y-3 sm:space-y-4"
          >
            <div className="p-3 sm:p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-1 sm:mb-2 text-sm sm:text-base">Full-Stack Development</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Flask, FastAPI, React, Node.js, Express.js</p>
            </div>
            <div className="p-3 sm:p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-1 sm:mb-2 text-sm sm:text-base">AI & Machine Learning</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">NLP, TensorFlow, Scikit-learn, Model Interpretability</p>
            </div>
            <div className="p-3 sm:p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-1 sm:mb-2 text-sm sm:text-base">Systems & Infrastructure</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Microservices, Docker, RabbitMQ, Databases</p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="space-y-4"
          >
            <div className="p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-2">Full-Stack Development</h3>
              <p className="text-sm text-muted-foreground">Flask, FastAPI, React, Node.js, Express.js</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-2">AI & Machine Learning</h3>
              <p className="text-sm text-muted-foreground">NLP, TensorFlow, Scikit-learn, Model Interpretability</p>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="font-semibold text-accent mb-2">Systems & Infrastructure</h3>
              <p className="text-sm text-muted-foreground">Microservices, Docker, RabbitMQ, Databases</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
