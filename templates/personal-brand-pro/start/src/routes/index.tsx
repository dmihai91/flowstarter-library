import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Send,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../hooks/useContent';

// Icon mapping for dynamic icons from content
const iconMap: Record<string, LucideIcon> = {
  BarChart3,
  Users,
  Award,
  Clock,
  Target,
  TrendingUp,
  Zap,
  Shield,
  Star,
  Mail,
  Phone,
  MapPin,
};

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    theme: (search.theme as string) || 'modern',
  }),
});

function HomePage() {
  const content = useContent();
  const { theme } = Route.useSearch();

  const themes: Record<string, any> = {
    modern: {
      gradient: 'bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700',
      cta: 'bg-gradient-to-tl from-emerald-500 to-teal-400',
      badge: 'text-cyan-400',
      primaryBtn: 'bg-white text-blue-600',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      servicesBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      resultsBadge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
      pricingBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      newsletter: 'bg-gradient-to-r from-blue-600 to-purple-600',
      faqBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      contact: 'bg-gradient-to-br from-gray-900 to-slate-800',
      formFocus: 'focus:ring-blue-500 focus:border-blue-500',
      formBtn: 'bg-gradient-to-tl from-blue-500 to-violet-500',
    },
    vibrant: {
      gradient: 'bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-500',
      cta: 'bg-gradient-to-tl from-yellow-400 to-orange-500',
      badge: 'text-yellow-200',
      primaryBtn: 'bg-white text-rose-600',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
      servicesBadge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
      resultsBadge: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
      pricingBadge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
      newsletter: 'bg-gradient-to-r from-rose-500 to-orange-500',
      faqBadge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
      contact: 'bg-gradient-to-br from-rose-900 to-orange-900',
      formFocus: 'focus:ring-rose-500 focus:border-rose-500',
      formBtn: 'bg-gradient-to-tl from-rose-500 to-orange-500',
    },
    ocean: {
      gradient: 'bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600',
      cta: 'bg-gradient-to-tl from-cyan-400 to-blue-500',
      badge: 'text-cyan-200',
      primaryBtn: 'bg-white text-cyan-700',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400',
      servicesBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      resultsBadge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
      pricingBadge: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400',
      newsletter: 'bg-gradient-to-r from-cyan-600 to-blue-600',
      faqBadge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      contact: 'bg-gradient-to-br from-blue-900 to-slate-900',
      formFocus: 'focus:ring-cyan-500 focus:border-cyan-500',
      formBtn: 'bg-gradient-to-tl from-cyan-500 to-blue-500',
    },
    forest: {
      gradient: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700',
      cta: 'bg-gradient-to-tl from-lime-400 to-green-500',
      badge: 'text-lime-200',
      primaryBtn: 'bg-white text-emerald-700',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
      servicesBadge: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      resultsBadge: 'bg-lime-100 dark:bg-lime-900/30 text-lime-600 dark:text-lime-400',
      pricingBadge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
      newsletter: 'bg-gradient-to-r from-emerald-600 to-green-600',
      faqBadge: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      contact: 'bg-gradient-to-br from-emerald-900 to-green-900',
      formFocus: 'focus:ring-emerald-500 focus:border-emerald-500',
      formBtn: 'bg-gradient-to-tl from-emerald-500 to-green-500',
    },
    midnight: {
      gradient: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
      cta: 'bg-gradient-to-tl from-indigo-500 to-purple-600',
      badge: 'text-indigo-300',
      primaryBtn: 'bg-white text-indigo-900',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300',
      servicesBadge: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
      resultsBadge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
      pricingBadge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300',
      newsletter: 'bg-gradient-to-r from-slate-800 to-indigo-900',
      faqBadge: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
      contact: 'bg-gradient-to-br from-black to-slate-900',
      formFocus: 'focus:ring-indigo-500 focus:border-indigo-500',
      formBtn: 'bg-gradient-to-tl from-indigo-500 to-purple-600',
    },
    sunset: {
      gradient: 'bg-gradient-to-br from-orange-500 via-red-500 to-pink-600',
      cta: 'bg-gradient-to-tl from-yellow-400 to-orange-500',
      badge: 'text-yellow-200',
      primaryBtn: 'bg-white text-orange-600',
      secondaryBtn: 'bg-white/10 border-white/30',
      aboutBadge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
      servicesBadge: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
      resultsBadge: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
      pricingBadge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
      newsletter: 'bg-gradient-to-r from-orange-500 to-red-500',
      faqBadge: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
      contact: 'bg-gradient-to-br from-red-900 to-orange-900',
      formFocus: 'focus:ring-orange-500 focus:border-orange-500',
      formBtn: 'bg-gradient-to-tl from-orange-500 to-red-500',
    },
     minimalist: {
      gradient: 'bg-slate-900',
      cta: 'bg-white text-black',
      badge: 'text-white',
      primaryBtn: 'bg-white text-black',
      secondaryBtn: 'border border-white/30 text-white',
      aboutBadge: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      servicesBadge: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      resultsBadge: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      pricingBadge: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      newsletter: 'bg-black',
      faqBadge: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
      contact: 'bg-gray-900',
      formFocus: 'focus:ring-gray-500 focus:border-gray-500',
      formBtn: 'bg-black text-white',
    },
    pastel: {
      gradient: 'bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200',
      cta: 'bg-white text-purple-500',
      badge: 'text-purple-600',
      primaryBtn: 'bg-white text-purple-500 shadow-sm',
      secondaryBtn: 'bg-white/40 border-white/60 text-slate-800',
      aboutBadge: 'bg-pink-100 text-pink-600',
      servicesBadge: 'bg-purple-100 text-purple-600',
      resultsBadge: 'bg-indigo-100 text-indigo-600',
      pricingBadge: 'bg-pink-100 text-pink-600',
      newsletter: 'bg-gradient-to-r from-pink-300 to-purple-300',
      faqBadge: 'bg-purple-100 text-purple-600',
      contact: 'bg-slate-100',
      formFocus: 'focus:ring-purple-400 focus:border-purple-400',
      formBtn: 'bg-gradient-to-r from-pink-400 to-purple-400 text-white',
    }
  };

  const currentTheme = themes[theme] || themes.modern;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <div className={currentTheme.gradient}>
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-between items-center py-6"
            >
              <Link to="/" className="text-2xl font-bold text-white">
                {content.navigation.brand}
              </Link>
              <div className="hidden md:flex space-x-8">
                {content.navigation.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="#contact"
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${currentTheme.cta} text-white hover:shadow-xl`}
                >
                  {content.navigation.cta}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </nav>

        <section className="relative pt-15 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="max-w-5xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/40 px-4 py-2 rounded-full text-sm mb-8"
            >
              <Star className={`h-4 w-4 ${currentTheme.badge}`} />
              <span className="text-white/90">{content.hero.badge}</span>
              <ArrowRight className="h-4 w-4 text-white/90" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
            >
              {content.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              {content.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg ${currentTheme.primaryBtn} hover:shadow-xl flex items-center justify-center`}
              >
                {content.hero.primaryCta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </motion.a>
              <motion.a
                href="#about"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md ${currentTheme.secondaryBtn} text-white hover:bg-white/20 flex items-center justify-center`}
              >
                <Rocket className="mr-2 h-5 w-5" />
                {content.hero.secondaryCta}
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center justify-center gap-12"
            >
              {content.hero.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  {stat.label === 'Rating' ? (
                    <>
                      <div className="flex items-center justify-center gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-5 w-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <div className="text-sm text-white/70">{stat.value} {stat.label}</div>
                    </>
                  ) : (
                    <>
                      <div className="text-3xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>

      {/* Stats Section */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {content.statsCards.map((stat, i) => {
              const IconComponent = iconMap[stat.icon] || BarChart3;
              // Map placeholder color to current theme color if possible, or use fallback
              // For simplicity, using hardcoded theme colors for stats as dynamic mapping is complex
              const colors = [
                'from-blue-500 to-cyan-500',
                'from-emerald-500 to-teal-400',
                'from-orange-500 to-yellow-500',
                'from-purple-500 to-pink-500'
              ];
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`relative overflow-hidden bg-gradient-to-br ${colors[i % colors.length]} p-6 rounded-2xl text-white shadow-xl`}
                >
                  <IconComponent className="h-10 w-10 mb-3 opacity-90" />
                  <div className="text-4xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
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
              <div className={`inline-block ${currentTheme.aboutBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
                {content.about.badge}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {content.about.title}
              </h2>
              {content.about.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  {paragraph}
                </p>
              ))}
              <div className="space-y-4">
                {content.about.certifications.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${currentTheme.aboutBadge}`}>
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
              {content.about.metrics.map((stat, i) => {
                const icons = [Target, Zap, Shield, Star];
                const colors = [
                  'from-blue-600 to-cyan-500',
                  'from-emerald-500 to-teal-400',
                  'from-orange-500 to-yellow-500',
                  'from-cyan-400 to-blue-500',
                ];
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

      {/* Services Section */}
      <section
        id="services"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`inline-block ${currentTheme.servicesBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {content.services.badge}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {content.services.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {content.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.services.items.map((service, i) => {
              const IconComponent = iconMap[service.icon] || Target;
              const colors = [
                'from-blue-600 to-cyan-500',
                'from-emerald-500 to-teal-400',
                'from-purple-600 to-pink-500',
              ];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8"
                >
                  <div
                    className={`flex items-center justify-center w-14 h-14 rounded-xl shadow-lg bg-gradient-to-tl ${colors[i % colors.length]} text-white mb-6`}
                  >
                    <IconComponent className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2"
                  >
                    {content.services.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`inline-block ${currentTheme.resultsBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {content.results.badge}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {content.results.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.results.testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${currentTheme.AVATAR_GRADIENT} rounded-full`}></div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className={`py-20 px-4 sm:px-6 lg:px-8 ${currentTheme.gradient.replace('from-blue-600 via-purple-600 to-indigo-700', 'from-blue-50 to-purple-50')} dark:from-gray-900 dark:to-gray-950`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`inline-block ${currentTheme.pricingBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {content.pricing.badge}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {content.pricing.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {content.pricing.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.pricing.plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 ${
                  plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">
                      ${plan.monthlyPrice}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 ml-1">
                      /month
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block w-full text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${currentTheme.newsletter}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
          >
            {content.newsletter.title}
          </motion.h2>
          <p className="text-xl text-white/90 mb-8">
            {content.newsletter.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder={content.newsletter.placeholder}
              className="px-6 py-4 rounded-xl w-full sm:w-96 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="h-5 w-5" />
              {content.newsletter.cta}
            </motion.button>
          </div>
          <p className="text-white/70 text-sm mt-4">
            {content.newsletter.disclaimer}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className={`inline-block ${currentTheme.faqBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {content.faq.badge}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              {content.faq.title}
            </h2>
          </div>
          <FAQ items={content.faq.items} />
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-20 px-4 sm:px-6 lg:px-8 ${currentTheme.contact}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="text-4xl font-bold mb-6">
                {content.contact.title}
              </h2>
              <p className="text-lg text-white/80 mb-8">
                {content.contact.subtitle}
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: content.contact.info.email.label,
                    value: content.contact.info.email.value,
                    color: 'from-blue-600 to-cyan-500',
                  },
                  {
                    icon: Phone,
                    label: content.contact.info.phone.label,
                    value: content.contact.info.phone.value,
                    color: 'from-emerald-500 to-teal-400',
                  },
                  {
                    icon: MapPin,
                    label: content.contact.info.location.label,
                    value: content.contact.info.location.value,
                    color: 'from-orange-500 to-yellow-500',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${item.color} text-white`}
                    >
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-white/70">{item.label}</div>
                      <div className="text-white">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {content.contact.form.name.label}
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.formFocus} outline-none transition-colors`}
                      placeholder={content.contact.form.name.placeholder}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {content.contact.form.email.label}
                    </label>
                    <input
                      type="email"
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.formFocus} outline-none transition-colors`}
                      placeholder={content.contact.form.email.placeholder}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {content.contact.form.subject.label}
                  </label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.formFocus} outline-none transition-colors`}
                    placeholder={content.contact.form.subject.placeholder}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {content.contact.form.message.label}
                  </label>
                  <textarea
                    rows={5}
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.formFocus} outline-none transition-colors resize-none`}
                    placeholder={content.contact.form.message.placeholder}
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${currentTheme.formBtn} text-white hover:shadow-xl flex items-center justify-center`}
                >
                  <Send className="mr-2 h-5 w-5" />
                  {content.contact.form.cta}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">{content.navigation.brand}</h3>
              <p className="text-white/70 mb-6">
                {content.footer.description}
              </p>
            </div>
            {content.footer.sections.map((section, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-4">{section.title}</h4>
                <ul className="space-y-2 text-white/70">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/60 text-sm">
              {content.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface FAQProps {
  items: Array<{ question: string; answer: string }>;
}

function FAQ({ items }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700 border dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <motion.button
            key={i}
            onClick={() => setOpen(isOpen ? null : i)}
            className="w-full text-left p-6 focus:outline-none transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {item.question}
              </h3>
              <span
                className={`transition-transform ${
                  isOpen ? 'rotate-45' : ''
                } text-gray-400 text-2xl`}
              >
                +
              </span>
            </div>
            <motion.div
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              className="overflow-hidden"
            >
              <p className="mt-3 text-gray-600 dark:text-gray-300">{item.answer}</p>
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
