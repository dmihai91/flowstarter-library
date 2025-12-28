import { createFileRoute } from '@tanstack/react-router';
import {
  BarChart3,
  Cloud,
  Code,
  Database,
  Figma,
  FileText,
  Github,
  Globe,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Shield,
  Slack,
  Star,
  Trello,
  Users,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Features } from '../components/Features';
import { HowItWorks } from '../components/HowItWorks';
import { Testimonials } from '../components/Testimonials';
import { Integrations } from '../components/Integrations';
import { Pricing } from '../components/Pricing';
import { CTA } from '../components/CTA';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

// Placeholder values for preview
const PROJECT_NAME = "SaaS Pro";
const PROJECT_DESCRIPTION = "The ultimate SaaS starter kit for modern founders";
const TARGET_USERS = "developers and entrepreneurs";
const HERO_USERS_LABEL = "Active Users";
const HERO_RATING_LABEL = "5-Star Rating";
const HERO_UPTIME_LABEL = "Uptime SLA";
const FEATURES_TITLE = "Everything you need to ship";
const BUSINESS_GOALS = "scale your business";
const FEATURE_1_TITLE = "Blazing Fast Performance";
const FEATURE_2_TITLE = "Enterprise Security";
const FEATURE_3_TITLE = "Developer Friendly API";
const FEATURE_4_TITLE = "Real-time Analytics";
const FEATURE_5_TITLE = "Team Collaboration";
const PRICING_TITLE = "Simple, transparent pricing";
const PLAN_1_NAME = "Starter";
const PLAN_2_NAME = "Professional";
const PLAN_3_NAME = "Enterprise";
const CTA_TITLE = "Ready to launch your idea?";

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    theme: (search.theme as string) || 'forest',
  }),
});

function HomePage() {
  const [showDemo, setShowDemo] = useState(false);
  const { theme } = Route.useSearch();

  const themes: Record<string, any> = {
    modern: {
      gradient: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700',
      button: 'bg-white text-blue-600',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-blue-500 to-blue-600', 'from-emerald-400 to-emerald-500', 'from-purple-600 to-pink-500', 'from-orange-400 to-orange-500'],
      cta: 'bg-gradient-to-br from-blue-600 to-violet-500',
      features: ['from-orange-500 to-yellow-500', 'from-emerald-500 to-teal-400', 'from-blue-600 to-cyan-500', 'from-purple-600 to-pink-500', 'from-blue-500 to-violet-500', 'from-gray-700 to-slate-700'],
      popular: 'bg-gradient-to-r from-blue-600 to-violet-500',
    },
    vibrant: {
      gradient: 'bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-500',
      button: 'bg-white text-rose-600',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-rose-500 to-red-500', 'from-orange-400 to-amber-500', 'from-purple-600 to-fuchsia-500', 'from-yellow-400 to-orange-500'],
      cta: 'bg-gradient-to-br from-rose-500 to-orange-500',
      features: ['from-rose-500 to-red-500', 'from-orange-500 to-amber-500', 'from-purple-600 to-fuchsia-500', 'from-blue-500 to-cyan-500', 'from-emerald-500 to-teal-500', 'from-slate-700 to-gray-800'],
      popular: 'bg-gradient-to-r from-rose-500 to-orange-500',
    },
    ocean: {
      gradient: 'bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600',
      button: 'bg-white text-cyan-700',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-cyan-500 to-blue-500', 'from-teal-400 to-emerald-500', 'from-indigo-500 to-purple-500', 'from-sky-400 to-blue-500'],
      cta: 'bg-gradient-to-br from-cyan-600 to-blue-600',
      features: ['from-cyan-500 to-blue-500', 'from-teal-500 to-emerald-500', 'from-indigo-500 to-violet-500', 'from-sky-500 to-blue-600', 'from-blue-600 to-indigo-600', 'from-slate-700 to-gray-800'],
      popular: 'bg-gradient-to-r from-cyan-600 to-blue-600',
    },
    forest: {
      gradient: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 dark:from-emerald-900 dark:via-green-950 dark:to-teal-950',
      button: 'bg-white text-emerald-700',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-emerald-500 to-green-600', 'from-lime-500 to-green-500', 'from-teal-600 to-cyan-600', 'from-green-500 to-emerald-600'],
      cta: 'bg-gradient-to-br from-emerald-600 to-green-600',
      features: ['from-emerald-500 to-green-600', 'from-lime-500 to-green-500', 'from-teal-600 to-cyan-600', 'from-green-600 to-emerald-700', 'from-cyan-600 to-blue-600', 'from-slate-700 to-gray-800'],
      popular: 'bg-gradient-to-r from-emerald-600 to-green-600',
    },
    midnight: {
      gradient: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
      button: 'bg-white text-indigo-900',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-indigo-900 to-slate-800', 'from-slate-800 to-zinc-800', 'from-purple-900 to-indigo-900', 'from-blue-900 to-slate-900'],
      cta: 'bg-gradient-to-br from-slate-900 to-indigo-900',
      features: ['from-indigo-500 to-purple-600', 'from-blue-600 to-indigo-600', 'from-purple-600 to-pink-600', 'from-slate-700 to-slate-800', 'from-zinc-700 to-neutral-800', 'from-stone-700 to-stone-800'],
      popular: 'bg-gradient-to-r from-indigo-900 to-slate-900',
    },
    sunset: {
      gradient: 'bg-gradient-to-br from-orange-500 via-red-500 to-pink-600',
      button: 'bg-white text-orange-600',
      buttonSecondary: 'bg-white/10 border-white/30 text-white',
      stats: ['from-orange-500 to-red-500', 'from-pink-500 to-rose-500', 'from-purple-500 to-indigo-500', 'from-yellow-500 to-orange-500'],
      cta: 'bg-gradient-to-br from-orange-500 to-pink-600',
      features: ['from-orange-500 to-red-500', 'from-pink-500 to-rose-500', 'from-purple-500 to-indigo-500', 'from-yellow-500 to-orange-500', 'from-red-500 to-pink-600', 'from-slate-700 to-gray-800'],
      popular: 'bg-gradient-to-r from-orange-500 to-pink-600',
    },
    minimalist: {
      gradient: 'bg-slate-900',
      button: 'bg-white text-black',
      buttonSecondary: 'border border-white/30 text-white hover:bg-white/10',
      stats: ['bg-slate-800', 'bg-slate-800', 'bg-slate-800', 'bg-slate-800'],
      cta: 'bg-slate-900',
      features: ['bg-slate-100 text-slate-900', 'bg-slate-100 text-slate-900', 'bg-slate-100 text-slate-900', 'bg-slate-100 text-slate-900', 'bg-slate-100 text-slate-900', 'bg-slate-100 text-slate-900'],
      popular: 'bg-black text-white',
    },
    pastel: {
      gradient: 'bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200',
      button: 'bg-white text-purple-500 shadow-sm',
      buttonSecondary: 'bg-white/40 border-white/60 text-slate-800',
      stats: ['from-pink-300 to-rose-300', 'from-purple-300 to-indigo-300', 'from-blue-300 to-cyan-300', 'from-emerald-300 to-teal-300'],
      cta: 'bg-gradient-to-br from-purple-200 to-pink-200',
      features: ['from-pink-200 to-rose-200', 'from-purple-200 to-indigo-200', 'from-blue-200 to-cyan-200', 'from-emerald-200 to-teal-200', 'from-orange-200 to-amber-200', 'from-gray-200 to-slate-200'],
      popular: 'bg-gradient-to-r from-pink-300 to-purple-300',
    }
  };

  const currentTheme = themes[theme] || themes.modern;
  const getFeatureColor = (i: number) => currentTheme.features?.[i] || currentTheme.features?.[0] || 'from-blue-500 to-purple-500';
  const getStatColor = (i: number) => currentTheme.stats?.[i] || currentTheme.stats?.[0] || 'from-blue-500 to-purple-500';

  // Stats data
  const stats = [
    {
      icon: Users,
      value: '10K+',
      label: HERO_USERS_LABEL,
    },
    {
      icon: Globe,
      value: '99.9%',
      label: HERO_UPTIME_LABEL,
    },
    {
      icon: Zap,
      value: '50ms',
      label: 'Avg Response',
    },
    {
      icon: Shield,
      value: 'SOC2',
      label: 'Certified',
    },
  ];

  // Features data
  const features = [
    {
      icon: Zap,
      title: FEATURE_1_TITLE,
      description:
        'Blazing fast performance with sub-50ms response times and global CDN distribution.',
    },
    {
      icon: Shield,
      title: FEATURE_2_TITLE,
      description:
        'Bank-level encryption, SOC2 compliance, and advanced threat protection built-in.',
    },
    {
      icon: Code,
      title: FEATURE_3_TITLE,
      description:
        'RESTful APIs, webhooks, SDKs for all major languages, and comprehensive documentation.',
    },
    {
      icon: BarChart3,
      title: FEATURE_4_TITLE,
      description:
        'Real-time dashboards, custom reports, and actionable insights at your fingertips.',
    },
    {
      icon: Cloud,
      title: 'Cloud Native',
      description:
        'Auto-scaling infrastructure that grows with your business. No limits, no surprises.',
    },
    {
      icon: Users,
      title: FEATURE_5_TITLE,
      description:
        'Built-in tools for seamless teamwork with roles, permissions, and shared workspaces.',
    },
  ];

  // How It Works steps
  const steps = [
    {
      step: '01',
      title: 'Sign Up',
      description:
        'Create your free account in seconds. No credit card required to get started.',
    },
    {
      step: '02',
      title: 'Connect',
      description:
        'Integrate with your existing tools and import your data with our easy setup wizard.',
    },
    {
      step: '03',
      title: 'Launch',
      description:
        'Start using the platform immediately with our intuitive interface and helpful guides.',
    },
  ];

  // Testimonials
  const testimonials = [
    {
      name: 'Alex Rivera',
      role: 'CTO, TechCorp',
      quote:
        'This platform cut our deployment time by 80%. The developer experience is unmatched.',
    },
    {
      name: 'Sarah Kim',
      role: 'Engineering Lead, StartupX',
      quote:
        'Finally, a tool that actually delivers on its promises. Our team productivity soared.',
    },
    {
      name: 'Marcus Johnson',
      role: 'VP Engineering, ScaleUp',
      quote:
        'The security features gave us peace of mind. SOC2 compliance out of the box was a game-changer.',
    },
  ];

  // Integrations
  const integrations = [
    { icon: Slack, name: 'Slack' },
    { icon: Github, name: 'GitHub' },
    { icon: Figma, name: 'Figma' },
    { icon: Trello, name: 'Trello' },
    { icon: Database, name: 'Database' },
    { icon: Cloud, name: 'AWS' },
    { icon: MessageSquare, name: 'Discord' },
    { icon: FileText, name: 'Notion' },
    { icon: Layers, name: 'Stripe' },
    { icon: Code, name: 'VS Code' },
    { icon: Globe, name: 'Vercel' },
    { icon: Zap, name: 'Zapier' },
  ];

  // Pricing plans
  const plans = [
    {
      name: PLAN_1_NAME,
      price: '$29',
      period: '/month',
      description: 'Perfect for individuals and small projects',
      features: [
        'Up to 3 team members',
        '5 GB storage',
        'Basic analytics',
        'Email support',
        'API access',
      ],
      popular: false,
    },
    {
      name: PLAN_2_NAME,
      price: '$79',
      period: '/month',
      description: 'For growing teams that need more power',
      features: [
        'Up to 20 team members',
        '100 GB storage',
        'Advanced analytics',
        'Priority support',
        'Custom integrations',
        'SSO authentication',
      ],
      popular: true,
    },
    {
      name: PLAN_3_NAME,
      price: 'Custom',
      period: '',
      description: 'For large organizations with complex needs',
      features: [
        'Unlimited team members',
        'Unlimited storage',
        'Custom analytics',
        'Dedicated support',
        'On-premise option',
        'SLA guarantee',
      ],
      popular: false,
    },
  ];

  // FAQ items
  const faqItems = [
    {
      q: 'How does the free trial work?',
      a: 'Start with full access to all Pro features for 14 days. No credit card required. At the end, choose a plan that fits your needs.',
    },
    {
      q: 'Can I switch plans later?',
      a: 'Absolutely! Upgrade or downgrade anytime. Changes take effect immediately and billing is prorated.',
    },
    {
      q: 'Is my data secure?',
      a: 'Yes. We use bank-level encryption, are SOC2 certified, and never share your data. You own your data completely.',
    },
    {
      q: 'Do you offer refunds?',
      a: 'Yes, we offer a 30-day money-back guarantee on all paid plans. No questions asked.',
    },
  ];

  // Contact info
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@saas-pro.com',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      color: 'from-emerald-500 to-teal-400',
    },
    {
      icon: Globe,
      label: 'Location',
      value: 'San Francisco, CA',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <div className={`${currentTheme.gradient}`}>
        <Navigation projectName={PROJECT_NAME} theme={currentTheme} />
        <Hero
          projectName={PROJECT_NAME}
          projectDescription={PROJECT_DESCRIPTION}
          targetUsers={TARGET_USERS}
          businessGoals={BUSINESS_GOALS}
          heroUsersLabel={HERO_USERS_LABEL}
          heroRatingLabel={HERO_RATING_LABEL}
          heroUptimeLabel={HERO_UPTIME_LABEL}
          theme={currentTheme}
        />
      </div>

      <Stats stats={stats} getStatColor={getStatColor} />

      <Features
        featuresTitle={FEATURES_TITLE}
        targetUsers={TARGET_USERS}
        features={features}
        getFeatureColor={getFeatureColor}
      />

      <HowItWorks steps={steps} />

      <Testimonials testimonials={testimonials} />

      <Integrations integrations={integrations} />

      <Pricing pricingTitle={PRICING_TITLE} plans={plans} theme={currentTheme} />

      <CTA ctaTitle={CTA_TITLE} projectName={PROJECT_NAME} theme={currentTheme} />

      <FAQ items={faqItems} />

      <Contact projectName={PROJECT_NAME} contactInfo={contactInfo} />

      <Footer projectName={PROJECT_NAME} targetUsers={TARGET_USERS} />

      {/* Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-white rounded-2xl shadow-soft-xl w-full max-w-3xl overflow-hidden animate-float">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Watch how it works
              </h3>
              <button
                onClick={() => setShowDemo(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="relative w-full aspect-video bg-gray-100">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-4 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDemo(false)}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold"
              >
                Close
              </button>
              <button className={`px-4 py-2 rounded-xl ${currentTheme.popular} text-white font-semibold hover:shadow-soft-xl hover:-translate-y-0.5 transition`}>
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
