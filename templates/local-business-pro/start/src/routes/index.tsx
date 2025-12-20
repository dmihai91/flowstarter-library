import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bath,
  Building2,
  CheckCircle,
  Clock,
  Flower2,
  Grid3X3,
  Hammer,
  Heart,
  Home,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Star,
  TreeDeciduous,
  Users,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';

// Placeholder Constants
const PROJECT_NAME = "Local Biz Pro";
const HERO_TITLE = "Quality Service You Can Trust";
const HERO_BADGE_TEXT = "Voted #1 in the City";
const PROJECT_DESCRIPTION = "Professional services for your home and business";
const HERO_VALUE_PROP = "Exceptional results";
const TARGET_USERS = "homeowners";
const HERO_CTA_TEXT = "Get a Quote";
const HERO_SECONDARY_CTA = "Our Services";
const STAT_YEARS = "15+";
const STAT_YEARS_LABEL = "Years Experience";
const STAT_CUSTOMERS = "2,500+";
const STAT_CUSTOMERS_LABEL = "Happy Clients";
const STAT_AWARDS = "12";
const ABOUT_TITLE = "Our Story";
const ABOUT_DESCRIPTION_1 = "Founded with a passion for quality craftsmanship, we have been serving the community for over a decade.";
const BUSINESS_GOALS = "your satisfaction";
const ABOUT_COMMITMENT = "exceeding expectations";
const SERVICES_BADGE = "What We Do";
const SERVICES_TITLE = "Our Services";
const SERVICES_SUBTITLE = "Comprehensive solutions tailored to your specific needs.";
const SERVICE_CTA = "Learn More";
const SERVICES_VIEW_ALL = "View All Services";
const TESTIMONIALS_BADGE = "Testimonials";
const TESTIMONIALS_TITLE = "What Our Clients Say";
const GALLERY_TITLE = "Our Portfolio";
const GALLERY_SUBTITLE = "Browse through our recent projects and see the quality of our work.";
const CTA_TITLE = "Ready to start your project?";
const CTA_DESCRIPTION = "Contact us today for a free consultation and estimate.";
const CTA_BUTTON_1 = "Call Us Now";
const CTA_BUTTON_2 = "Email Us";
const LOCATION_TITLE = "Visit Us";
const HOURS_TITLE = "Business Hours";
const HOURS_1_DAYS = "Mon - Fri";
const HOURS_1_TIME = "8:00 AM - 6:00 PM";
const HOURS_2_DAYS = "Saturday";
const HOURS_2_TIME = "9:00 AM - 4:00 PM";
const HOURS_3_DAYS = "Sunday";
const HOURS_3_TIME = "Closed";
const CONTACT_TITLE = "Get in Touch";
const CONTACT_DESCRIPTION = "We'd love to hear from you. Fill out the form below or reach out directly.";
const FORM_FIELD_2_LABEL = "Email";
const FORM_FIELD_2_TYPE = "email";
const FORM_FIELD_2_PLACEHOLDER = "you@example.com";
const FORM_FIELD_3_LABEL = "Message";
const FORM_FIELD_3_PLACEHOLDER = "Tell us about your project...";
const FORM_SUBMIT_TEXT = "Send Message";
const FOOTER_DESCRIPTION = "Providing top-notch services to our community since 2008.";
const FOOTER_CONTACT_LINK = "Contact Us";
const NAV_SERVICES_LABEL = "Services";
const PROJECT_NAME_SLUG = "local-biz";

// Business Icons
const BusinessIcons = {
  primary: Hammer,
  secondary: Wrench, // Using generic fallback if not defined
  accent: Star,
};

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    theme: (search.theme as string) || 'modern',
  }),
});

function HomePage() {
  const { theme } = Route.useSearch();

  const themes: Record<string, any> = {
    modern: {
      HERO_GRADIENT: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700',
      SPARKLE_COLOR: 'text-cyan-400',
      PRIMARY_TEXT_COLOR: 'text-blue-600',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-cyan-400 to-emerald-400',
      BADGE_BG_COLOR: 'bg-blue-100 dark:bg-blue-900/30',
      BADGE_TEXT_COLOR: 'text-blue-600 dark:text-blue-400',
      HOURS_BG_COLOR: 'bg-blue-50 dark:bg-blue-900/20',
      LOCATION_BG_COLOR: 'bg-indigo-50 dark:bg-indigo-900/20',
      SECONDARY_TEXT_COLOR: 'text-indigo-600 dark:text-indigo-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      SERVICES_SECTION_BG: 'bg-slate-50 dark:bg-slate-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-blue-600 to-indigo-600',
      PRIMARY_GRADIENT_TL: 'from-blue-600 to-indigo-600',
      TESTIMONIAL_BADGE_BG: 'bg-indigo-100 dark:bg-indigo-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-indigo-600 dark:text-indigo-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-blue-400 to-indigo-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    },
    vibrant: {
      HERO_GRADIENT: 'bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-500',
      SPARKLE_COLOR: 'text-yellow-300',
      PRIMARY_TEXT_COLOR: 'text-rose-600',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-yellow-400 to-orange-500',
      BADGE_BG_COLOR: 'bg-rose-100 dark:bg-rose-900/30',
      BADGE_TEXT_COLOR: 'text-rose-600 dark:text-rose-400',
      HOURS_BG_COLOR: 'bg-rose-50 dark:bg-rose-900/20',
      LOCATION_BG_COLOR: 'bg-orange-50 dark:bg-orange-900/20',
      SECONDARY_TEXT_COLOR: 'text-orange-600 dark:text-orange-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-rose-500 to-orange-500',
      SERVICES_SECTION_BG: 'bg-orange-50/30 dark:bg-gray-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-rose-500 to-orange-500',
      PRIMARY_GRADIENT_TL: 'from-rose-500 to-orange-500',
      TESTIMONIAL_BADGE_BG: 'bg-orange-100 dark:bg-orange-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-orange-600 dark:text-orange-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-rose-400 to-orange-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-rose-500 focus:border-rose-500',
    },
    forest: {
      HERO_GRADIENT: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700',
      SPARKLE_COLOR: 'text-lime-300',
      PRIMARY_TEXT_COLOR: 'text-emerald-700',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-lime-400 to-green-500',
      BADGE_BG_COLOR: 'bg-emerald-100 dark:bg-emerald-900/30',
      BADGE_TEXT_COLOR: 'text-emerald-700 dark:text-emerald-400',
      HOURS_BG_COLOR: 'bg-emerald-50 dark:bg-emerald-900/20',
      LOCATION_BG_COLOR: 'bg-green-50 dark:bg-green-900/20',
      SECONDARY_TEXT_COLOR: 'text-green-700 dark:text-green-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-emerald-600 to-green-600',
      SERVICES_SECTION_BG: 'bg-stone-50 dark:bg-stone-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-emerald-600 to-green-600',
      PRIMARY_GRADIENT_TL: 'from-emerald-600 to-green-600',
      TESTIMONIAL_BADGE_BG: 'bg-green-100 dark:bg-green-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-green-700 dark:text-green-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-emerald-400 to-green-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
    },
    midnight: {
      HERO_GRADIENT: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
      SPARKLE_COLOR: 'text-indigo-300',
      PRIMARY_TEXT_COLOR: 'text-indigo-900',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-indigo-400 to-purple-500',
      BADGE_BG_COLOR: 'bg-indigo-100 dark:bg-indigo-900/30',
      BADGE_TEXT_COLOR: 'text-indigo-800 dark:text-indigo-300',
      HOURS_BG_COLOR: 'bg-slate-100 dark:bg-slate-800',
      LOCATION_BG_COLOR: 'bg-zinc-100 dark:bg-zinc-800',
      SECONDARY_TEXT_COLOR: 'text-slate-700 dark:text-slate-300',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-slate-800 to-indigo-900',
      SERVICES_SECTION_BG: 'bg-gray-100 dark:bg-black',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-slate-800 to-indigo-900',
      PRIMARY_GRADIENT_TL: 'from-slate-800 to-indigo-900',
      TESTIMONIAL_BADGE_BG: 'bg-purple-100 dark:bg-purple-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-purple-800 dark:text-purple-300',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500',
    }
  };

  const currentTheme = themes[theme] || themes.modern;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <div className={currentTheme.HERO_GRADIENT}>
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-between items-center py-6"
            >
              <Link to="/" className="text-2xl font-bold text-white">
                {PROJECT_NAME}
              </Link>
              <div className="hidden md:flex space-x-8">
                <a href="#about" className="text-white/90 hover:text-white transition-colors">About</a>
                <a href="#services" className="text-white/90 hover:text-white transition-colors">{NAV_SERVICES_LABEL}</a>
                <a href="#gallery" className="text-white/90 hover:text-white transition-colors">Gallery</a>
                <a href="#contact" className="text-white/90 hover:text-white transition-colors">Contact</a>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#contact"
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${currentTheme.CTA_BUTTON_GRADIENT} text-gray-900 hover:shadow-xl`}
                >
                  {HERO_CTA_TEXT}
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
              <Sparkles className={`h-4 w-4 ${currentTheme.SPARKLE_COLOR}`} />
              <span className="text-white/90">{HERO_BADGE_TEXT}</span>
              <ArrowRight className="h-4 w-4 text-white/90" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
            >
              {HERO_TITLE}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              {PROJECT_DESCRIPTION} - {HERO_VALUE_PROP} for {TARGET_USERS}.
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
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white ${currentTheme.PRIMARY_TEXT_COLOR} hover:shadow-xl flex items-center justify-center`}
              >
                {HERO_CTA_TEXT}
                <ArrowRight className="ml-2 h-5 w-5" />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 flex items-center justify-center"
              >
                <BusinessIcons.primary className="mr-2 h-5 w-5" />
                {HERO_SECONDARY_CTA}
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center justify-center gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{STAT_YEARS}</div>
                <div className="text-sm text-white/70">{STAT_YEARS_LABEL}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-white/70">4.9/5 Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{STAT_CUSTOMERS}</div>
                <div className="text-sm text-white/70">{STAT_CUSTOMERS_LABEL}</div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Stats Section */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: BusinessIcons.primary, value: STAT_YEARS, label: STAT_YEARS_LABEL, color: 'from-blue-500 to-blue-600' },
              { icon: Users, value: STAT_CUSTOMERS, label: STAT_CUSTOMERS_LABEL, color: 'from-emerald-400 to-emerald-500' },
              { icon: Award, value: STAT_AWARDS, label: 'Awards Won', color: 'from-purple-500 to-pink-500' },
              { icon: Clock, value: '24/7', label: 'Support', color: 'from-orange-400 to-orange-500' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative overflow-hidden bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-xl`}
              >
                <stat.icon className="h-10 w-10 mb-3 opacity-90" />
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={`inline-block ${currentTheme.BADGE_BG_COLOR} ${currentTheme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
                Our Story
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {ABOUT_TITLE}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                {ABOUT_DESCRIPTION_1}
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Our commitment is focused on {BUSINESS_GOALS} while {ABOUT_COMMITMENT}.
              </p>
              <div className="space-y-4">
                {['Licensed & Insured', 'Experienced Team', 'Satisfaction Guaranteed'].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full ${currentTheme.BADGE_BG_COLOR} flex items-center justify-center`}>
                      <CheckCircle className={`h-4 w-4 ${currentTheme.BADGE_TEXT_COLOR}`} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Hammer, value: '500+', label: 'Projects Done', color: 'from-green-500 to-emerald-500' },
                { icon: Heart, value: STAT_YEARS, label: 'Years of Passion', color: 'from-rose-500 to-pink-500' },
                { icon: Award, value: STAT_AWARDS, label: 'Industry Awards', color: 'from-amber-500 to-orange-500' },
                { icon: Star, value: '4.9/5', label: 'Customer Rating', color: 'from-yellow-400 to-amber-400' },
              ].map((stat, i) => (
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

      {/* Services/Offerings Section */}
      <section id="services" className={`py-20 px-4 sm:px-6 lg:px-8 ${currentTheme.SERVICES_SECTION_BG}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`inline-block ${currentTheme.BADGE_BG_COLOR} ${currentTheme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {SERVICES_BADGE}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {SERVICES_TITLE}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {SERVICES_SUBTITLE}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Hammer, title: 'Installation', description: 'Expert installation services for all your needs.', price: 'Custom Quote', color: 'from-blue-500 to-cyan-500' },
              { icon: Wrench, title: 'Repair', description: 'Fast and reliable repairs to get you back on track.', price: 'From $99', color: 'from-emerald-500 to-teal-500' },
              { icon: Sparkles, title: 'Maintenance', description: 'Regular maintenance to ensure longevity.', price: 'Monthly Plans', color: 'from-purple-500 to-pink-500' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8"
              >
                <div className={`flex items-center justify-center w-14 h-14 rounded-xl shadow-lg bg-gradient-to-tl ${item.color} text-white mb-6`}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${currentTheme.PRIMARY_TEXT_COLOR}`}>{item.price}</span>
                  <a href="#contact" className={`${currentTheme.PRIMARY_TEXT_COLOR} font-semibold hover:opacity-80 transition-colors flex items-center gap-2`}>
                    {SERVICE_CTA} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold ${currentTheme.PRIMARY_GRADIENT} text-white shadow-lg hover:shadow-xl transition-all`}
            >
              {SERVICES_VIEW_ALL}
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className={`inline-block ${currentTheme.TESTIMONIAL_BADGE_BG} ${currentTheme.TESTIMONIAL_BADGE_TEXT} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              {TESTIMONIALS_BADGE}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {TESTIMONIALS_TITLE}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'John Doe', role: 'Homeowner', quote: 'Excellent service! Highly recommended.' },
              { name: 'Jane Smith', role: 'Business Owner', quote: 'Professional and timely. Will use again.' },
              { name: 'Mike Johnson', role: 'Developer', quote: 'Great attention to detail and quality.' },
            ].map((testimonial, i) => (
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
                    <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${currentTheme.AVATAR_GRADIENT} rounded-full`}></div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Portfolio
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              {GALLERY_TITLE}
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              {GALLERY_SUBTITLE}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { title: 'Kitchen Remodel', category: 'Interior', icon: UtensilsCrossed, featured: true },
              { title: 'Deck Build', category: 'Outdoor', icon: TreeDeciduous },
              { title: 'Bathroom', category: 'Interior', icon: Bath },
              { title: 'Landscaping', category: 'Outdoor', icon: Flower2 },
              { title: 'Office Space', category: 'Commercial', icon: Building2 },
              { title: 'Home Addition', category: 'Construction', icon: Home, featured: true },
              { title: 'Flooring', category: 'Interior', icon: Grid3X3 },
              { title: 'Roofing', category: 'Exterior', icon: Hammer },
            ].map((project, i) => {
              const IconComponent = project.icon;
              return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${project.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                {/* Card with image placeholder */}
                <div className="aspect-square w-full h-full relative">
                  {/* Gradient background simulating image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900" />
                  
                  {/* Noise texture overlay */}
                  <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />
                  
                  {/* Accent color overlay */}
                  <div className={`absolute inset-0 ${currentTheme.GALLERY_GRADIENT} opacity-30 mix-blend-overlay`} />
                  
                  {/* Bottom gradient for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-black/40 backdrop-blur-md border border-white/10 text-white/90 px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Icon for project type */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`${project.featured ? 'w-24 h-24' : 'w-16 h-16'} rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300`}>
                      <IconComponent className={`${project.featured ? 'h-12 w-12' : 'h-7 w-7'} text-white/60 group-hover:text-white/90 transition-colors`} />
                    </div>
                  </div>
                  
                  {/* Project info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className={`text-white font-semibold ${project.featured ? 'text-xl' : 'text-sm'} mb-1`}>{project.title}</h3>
                    <p className="text-white/60 text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View details <ArrowRight className="h-3 w-3" />
                    </p>
                  </div>
                  
                  {/* Hover border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/20 transition-colors duration-300" />
                </div>
              </motion.div>
            );})}
          </div>
          
          {/* View more button */}
          <div className="text-center mt-12">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-xl font-medium hover:bg-white/10 transition-all"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${currentTheme.PRIMARY_GRADIENT}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
          >
            {CTA_TITLE}
          </motion.h2>
          <p className="text-xl text-white/90 mb-8">
            {CTA_DESCRIPTION}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 bg-white ${currentTheme.PRIMARY_TEXT_COLOR} rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2`}
            >
              <Phone className="h-5 w-5" />
              {CTA_BUTTON_1}
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="h-5 w-5" />
              {CTA_BUTTON_2}
            </motion.a>
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className={`inline-block ${currentTheme.BADGE_BG_COLOR} ${currentTheme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
                Visit Us
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{LOCATION_TITLE}</h2>
              
              <div className="space-y-6">
                <div className={`${currentTheme.HOURS_BG_COLOR} rounded-xl p-6`}>
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className={`h-6 w-6 ${currentTheme.BADGE_TEXT_COLOR}`} />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{HOURS_TITLE}</h3>
                  </div>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <div className="flex justify-between">
                      <span>{HOURS_1_DAYS}</span>
                      <span className="font-semibold">{HOURS_1_TIME}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{HOURS_2_DAYS}</span>
                      <span className="font-semibold">{HOURS_2_TIME}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{HOURS_3_DAYS}</span>
                      <span className="font-semibold">{HOURS_3_TIME}</span>
                    </div>
                  </div>
                </div>

                <div className={`${currentTheme.LOCATION_BG_COLOR} rounded-xl p-6`}>
                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className={`h-6 w-6 ${currentTheme.SECONDARY_TEXT_COLOR}`} />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Location</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    123 Main Street<br />
                    Downtown District<br />
                    Your City, ST 12345
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`${currentTheme.GALLERY_GRADIENT} rounded-2xl p-1`}
            >
              <div className="bg-gray-200 dark:bg-gray-800 rounded-xl h-full min-h-[400px] flex items-center justify-center">
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Map Location</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className={`inline-block ${currentTheme.BADGE_BG_COLOR} ${currentTheme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              Frequently Asked Questions
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Common Questions</h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="text-4xl font-bold mb-6">{CONTACT_TITLE}</h2>
              <p className="text-lg text-white/80 mb-8">
                {CONTACT_DESCRIPTION}
              </p>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', color: 'from-blue-500 to-cyan-500' },
                  { icon: Mail, label: 'Email', value: `hello@${PROJECT_NAME_SLUG}.com`, color: 'from-emerald-500 to-teal-400' },
                  { icon: MapPin, label: 'Location', value: '123 Main Street, Downtown', color: 'from-purple-500 to-pink-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${item.color} text-white`}>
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.FORM_FOCUS_RING} outline-none transition-colors`}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{FORM_FIELD_2_LABEL}</label>
                    <input
                      type={FORM_FIELD_2_TYPE}
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.FORM_FOCUS_RING} outline-none transition-colors`}
                      placeholder={FORM_FIELD_2_PLACEHOLDER}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{FORM_FIELD_3_LABEL}</label>
                  <textarea
                    rows={4}
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${currentTheme.FORM_FOCUS_RING} outline-none transition-colors resize-none`}
                    placeholder={FORM_FIELD_3_PLACEHOLDER}
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl ${currentTheme.PRIMARY_GRADIENT_TL} text-white hover:shadow-xl flex items-center justify-center`}
                >
                  <Send className="mr-2 h-5 w-5" />
                  {FORM_SUBMIT_TEXT}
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
              <h3 className="text-2xl font-bold mb-4">{PROJECT_NAME}</h3>
              <p className="text-white/70 mb-6">
                {FOOTER_DESCRIPTION}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">{NAV_SERVICES_LABEL}</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">{FOOTER_CONTACT_LINK}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li>123 Main Street</li>
                <li>Downtown District</li>
                <li>+1 (555) 123-4567</li>
                <li>hello@{PROJECT_NAME_SLUG}.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} {PROJECT_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    { q: 'How do I get started?', a: 'Simply contact us for a free quote, and we will guide you through the process.' },
    { q: 'Are you licensed and insured?', a: 'Yes, we are fully licensed and insured for your peace of mind.' },
    { q: 'What areas do you serve?', a: 'We serve the greater metropolitan area and surrounding suburbs.' },
    { q: 'Do you offer warranties?', a: 'Yes, we stand behind our work with comprehensive warranties on labor and materials.' },
  ];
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
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.q}</h3>
              <span className={`transition-transform ${isOpen ? 'rotate-45' : ''} text-gray-400 text-2xl`}>+</span>
            </div>
            <motion.div
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              className="overflow-hidden"
            >
              <p className="mt-3 text-gray-600 dark:text-gray-300">{item.a}</p>
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
