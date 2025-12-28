import { createFileRoute } from '@tanstack/react-router';
import {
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
  LucideIcon,
} from 'lucide-react';
import { useContent } from '../hooks/useContent';
import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { Pricing } from '../components/Pricing';
import { Newsletter } from '../components/Newsletter';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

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
    theme: (search.theme as string) || 'sunset',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-blue-400 to-indigo-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-rose-400 to-orange-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-cyan-400 to-blue-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-emerald-400 to-green-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    },
    sunset: {
      gradient: 'bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 dark:from-orange-900 dark:via-red-900 dark:to-pink-950',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-orange-400 to-red-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-gray-400 to-gray-500',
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
      AVATAR_GRADIENT: 'bg-gradient-to-br from-pink-400 to-purple-500',
    }
  };

  const currentTheme = themes[theme] || themes.modern;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <div className={currentTheme.gradient}>
        <Navigation navigation={content.navigation} theme={currentTheme} />
        <Hero hero={content.hero} theme={currentTheme} />
      </div>

      <Stats statsCards={content.statsCards} iconMap={iconMap} />

      <About about={content.about} theme={currentTheme} />

      <Services services={content.services} iconMap={iconMap} theme={currentTheme} />

      <Testimonials results={content.results} theme={currentTheme} />

      <Pricing pricing={content.pricing} theme={currentTheme} />

      <Newsletter newsletter={content.newsletter} theme={currentTheme} />

      <FAQ faq={content.faq} theme={currentTheme} />

      <Contact contact={content.contact} theme={currentTheme} />

      <Footer navigation={content.navigation} footer={content.footer} />
    </div>
  );
}
