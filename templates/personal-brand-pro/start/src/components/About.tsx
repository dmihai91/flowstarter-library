import { motion } from 'framer-motion';
import { CheckCircle, Target, Zap, Shield, Star, LucideIcon } from 'lucide-react';

interface AboutProps {
  about: {
    badge: string;
    title: string;
    paragraphs: string[];
    certifications: string[];
    metrics: Array<{ value: string; label: string }>;
  };
  theme: {
    aboutBadge: string;
  };
}

export function About({ about, theme }: AboutProps) {
  const icons = [Target, Zap, Shield, Star];
  const colors = [
    'from-blue-600 to-cyan-500',
    'from-emerald-500 to-teal-400',
    'from-orange-500 to-yellow-500',
    'from-cyan-400 to-blue-500',
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={`inline-block ${theme.aboutBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {about.badge}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              {about.title}
            </h2>
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                {paragraph}
              </p>
            ))}
            <div className="space-y-4">
              {about.certifications.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${theme.aboutBadge}`}>
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-6">
            {about.metrics.map((stat, i) => {
              const IconComponent = icons[i % icons.length];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center ${
                    i % 2 === 1 ? 'mt-8' : ''
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${colors[i % colors.length]} text-white mx-auto mb-4`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

