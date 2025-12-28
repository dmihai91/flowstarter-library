import { motion } from 'framer-motion';
import { Award, CheckCircle, Heart, Hammer, Star, LucideIcon } from 'lucide-react';

interface Metric {
  icon: LucideIcon;
  value: string;
  label: string;
  color: string;
}

interface AboutProps {
  aboutTitle: string;
  aboutDescription1: string;
  businessGoals: string;
  aboutCommitment: string;
  certifications: string[];
  metrics: Metric[];
  theme: {
    BADGE_BG_COLOR: string;
    BADGE_TEXT_COLOR: string;
  };
}

export function About({
  aboutTitle,
  aboutDescription1,
  businessGoals,
  aboutCommitment,
  certifications,
  metrics,
  theme,
}: AboutProps) {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={`inline-block ${theme.BADGE_BG_COLOR} ${theme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              Our Story
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              {aboutTitle}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              {aboutDescription1}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Our commitment is focused on {businessGoals} while {aboutCommitment}.
            </p>
            <div className="space-y-4">
              {certifications.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full ${theme.BADGE_BG_COLOR} flex items-center justify-center`}>
                    <CheckCircle className={`h-4 w-4 ${theme.BADGE_TEXT_COLOR}`} />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 text-center ${i % 2 === 1 ? 'mt-8' : ''}`}
              >
                <div className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${stat.color} text-white mx-auto mb-4`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

