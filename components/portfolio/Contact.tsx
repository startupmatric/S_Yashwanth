'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:yash33307@gmail.com', color: 'text-red-500' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/yashwanth-s072003', color: 'text-blue-600' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/startupmatric', color: 'text-white' },
    { icon: Twitter, label: 'LeetCode', href: 'https://leetcode.com/yashwanth9390', color: 'text-cyan-400' },
  ];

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
    <section id="contact" className="py-16 sm:py-20 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-12 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Let&apos;s <span className="text-accent">Connect</span>
          </h2>
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground px-2">
            Have a project in mind? Let&apos;s build something amazing together.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 sm:gap-12"
        >
          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-6"
          >
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 bg-card border border-border rounded-lg focus:border-accent focus:outline-none transition-colors text-foreground text-sm"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 bg-card border border-border rounded-lg focus:border-accent focus:outline-none transition-colors text-foreground text-sm"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 sm:px-4 py-2 bg-card border border-border rounded-lg focus:border-accent focus:outline-none transition-colors text-foreground resize-none text-sm"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-background font-semibold text-sm sm:text-base rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-shadow"
            >
              {submitted ? 'Message Sent!' : 'Send Message'}
            </motion.button>
            {submitted && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs sm:text-sm text-accent"
              >
                Thanks for reaching out! I&apos;ll get back to you soon.
              </motion.p>
            )}
          </motion.form>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Connect With Me</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 sm:p-4 md:p-6 bg-card border border-border rounded-lg hover:border-accent transition-colors flex flex-col items-center gap-2 sm:gap-3 group"
                    >
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 ${social.color}`} />
                      <span className="text-xs sm:text-sm font-medium text-foreground group-hover:text-accent transition-colors text-center">
                        {social.label}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-accent/20 rounded-lg">
              <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Quick Contact Info</h4>
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Email</p>
                  <a
                    href="mailto:yash33307@gmail.com"
                    className="text-accent font-semibold hover:underline text-xs sm:text-sm break-all"
                  >
                    yash33307@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Phone</p>
                  <a
                    href="tel:+919390337164"
                    className="text-accent font-semibold hover:underline text-xs sm:text-sm"
                  >
                    +91-9390337164
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">Location</p>
                  <p className="text-xs sm:text-sm text-foreground">Hyderabad, India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
