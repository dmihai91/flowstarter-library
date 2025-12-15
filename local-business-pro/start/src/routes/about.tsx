import { createFileRoute, Link } from '@tanstack/react-router';
import { Award, CheckCircle, Shield, Star, Target, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

function AboutPage() {
  const values = [
    {
      icon: Target,
      title: '{{ ABOUT_VALUE_1_TITLE }}',
      desc: '{{ ABOUT_VALUE_1_DESCRIPTION }}',
    },
    {
      icon: Shield,
      title: '{{ ABOUT_VALUE_2_TITLE }}',
      desc: '{{ ABOUT_VALUE_2_DESCRIPTION }}',
    },
    {
      icon: Users,
      title: '{{ ABOUT_VALUE_3_TITLE }}',
      desc: '{{ ABOUT_VALUE_3_DESCRIPTION }}',
    },
  ];

  const stats = [
    {
      icon: Users,
      value: '{{ ABOUT_STAT_1_VALUE }}',
      label: '{{ ABOUT_STAT_1_LABEL }}',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: CheckCircle,
      value: '{{ ABOUT_STAT_2_VALUE }}',
      label: '{{ ABOUT_STAT_2_LABEL }}',
      color: 'from-emerald-400 to-emerald-500',
    },
    {
      icon: Star,
      value: '{{ ABOUT_STAT_3_VALUE }}',
      label: '{{ ABOUT_STAT_3_LABEL }}',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Award,
      value: '{{ ABOUT_STAT_4_VALUE }}',
      label: '{{ ABOUT_STAT_4_LABEL }}',
      color: 'from-orange-400 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with gradient */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-blue-600 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-violet-500 to-purple-600 opacity-90"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link to="/" className="text-2xl font-bold text-white">
              {{ PROJECT_NAME }}
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link to="/about" className="text-white font-semibold">
                {{ NAVIGATION_ABOUT }}
              </Link>
              <Link
                to="/services"
                className="text-white/90 hover:text-white transition-colors"
              >
                {{ NAVIGATION_SERVICES }}
              </Link>
              <Link
                to="/pricing"
                className="text-white/90 hover:text-white transition-colors"
              >
                {{ NAVIGATION_PRICING }}
              </Link>
              <Link
                to="/contact"
                className="text-white/90 hover:text-white transition-colors"
              >
                {{ NAVIGATION_CONTACT }}
              </Link>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl from-emerald-500 to-teal-400 text-white hover:shadow-soft-xl hover:-translate-y-0.5"
            >
              {{ NAVIGATION_GET_STARTED }}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            {{ ABOUT_HERO_TITLE }}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-white/90"
          >
            {{ ABOUT_HERO_SUBTITLE }}
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-soft-xl p-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              {{ ABOUT_MISSION_TITLE }}
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
              {{ ABOUT_MISSION_DESCRIPTION }}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-16 text-center"
          >
            {{ ABOUT_VALUES_TITLE }}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 text-center"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-xl shadow-lg bg-gradient-to-tl from-blue-600 to-cyan-500 text-white mx-auto mb-6">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-16 text-center"
          >
            {{ ABOUT_STATS_TITLE }}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative overflow-hidden bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-soft-xl text-center`}
              >
                <stat.icon className="h-10 w-10 mx-auto mb-3 opacity-90" />
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            {{ ABOUT_CTA_TITLE }}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 mb-8"
          >
            {{ ABOUT_CTA_SUBTITLE }}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-block px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5"
            >
              {{ ABOUT_CTA_BUTTON }}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {{ PROJECT_NAME }}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
