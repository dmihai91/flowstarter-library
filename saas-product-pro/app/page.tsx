'use client';

import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Code,
  Globe,
  Lock,
  Rocket,
  Shield,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

export default function HomePage() {
  const [showDemo, setShowDemo] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 gradient-x">
        {/* Navigation */}
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="text-2xl font-bold text-white">
                {{ PROJECT_NAME }}
              </div>
              <div className="hidden md:flex space-x-8">
                <a
                  href="#features"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#contact"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </div>
              <button className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5">
                Start Free Trial
              </button>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative pt-15 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="max-w-5xl mx-auto text-center text-white relative">
            <div className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/40 px-4 py-2 rounded-full text-sm mb-8">
              <Rocket className="h-4 w-4 text-indigo-400" />
              <span className="text-white/90">
                Join 5,000+ companies transforming their business
              </span>
              <ArrowRight className="h-4 w-4 text-white/90" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
              {{ PROJECT_NAME }}
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              {{ PROJECT_DESCRIPTION }} - The platform that {{ TARGET_USERS }}{' '}
              trust.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5 flex items-center justify-center">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => setShowDemo(true)}
                className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 flex items-center justify-center"
              >
                <Globe className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>

            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">50k+</div>
                <div className="text-sm text-white/70">{{ HERO_USERS_LABEL }}</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <div className="text-sm text-white/70">{{ HERO_RATING_LABEL }}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-sm text-white/70">{{ HERO_UPTIME_LABEL }}</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stats */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              value: '50k+',
              label: '{{ HERO_USERS_LABEL }}',
              color: 'from-blue-500 to-blue-600',
            },
            {
              icon: Globe,
              value: '120+',
              label: '{{ STATS_CARDS_COUNTRIES_LABEL }}',
              color: 'from-emerald-400 to-emerald-500',
            },
            {
              icon: BarChart3,
              value: '99.9%',
              label: '{{ HERO_UPTIME_LABEL }}',
              color: 'from-purple-600 to-pink-500',
            },
            {
              icon: Zap,
              value: '2x',
              label: '{{ STATS_CARDS_FASTER_LABEL }}',
              color: 'from-orange-400 to-orange-500',
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-soft-xl`}
            >
              <stat.icon className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Logos */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-soft-xl p-8 hover-tilt">
            <div className="text-center mb-6">
              <p className="text-sm uppercase tracking-wider text-gray-500">
                {{ TRUST_TRUSTED_BY }}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-6 items-center justify-items-center opacity-80">
              <img
                src="/img/small-logos/logo-slack.svg"
                alt="Slack"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-spotify.svg"
                alt="Spotify"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-invision.svg"
                alt="Invision"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-atlassian.svg"
                alt="Atlassian"
                className="h-8"
              />
              <img src="/img/theme/paypal.png" alt="PayPal" className="h-7" />
              <img src="/img/theme/visa.png" alt="Visa" className="h-7" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Features
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ FEATURES_TITLE }}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Powerful features to help you achieve {{ BUSINESS_GOALS }}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: {{ FEATURE_1_TITLE }},
                desc: 'Optimized for speed and performance',
                color: 'from-orange-500 to-yellow-500',
              },
              {
                icon: Shield,
                title: {{ FEATURE_2_TITLE }},
                desc: 'Enterprise-grade security built-in',
                color: 'from-emerald-500 to-teal-400',
              },
              {
                icon: Code,
                title: {{ FEATURE_3_TITLE }},
                desc: 'Powerful APIs and integrations',
                color: 'from-blue-600 to-cyan-500',
              },
              {
                icon: BarChart3,
                title: {{ FEATURE_4_TITLE }},
                desc: 'Real-time insights and reporting',
                color: 'from-purple-600 to-pink-500',
              },
              {
                icon: Users,
                title: {{ FEATURE_5_TITLE }},
                desc: 'Work together seamlessly',
                color: 'from-blue-500 to-violet-500',
              },
              {
                icon: Lock,
                title: {{ FEATURE_6_TITLE }},
                desc: 'Your data stays yours',
                color: 'from-gray-700 to-slate-700',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 group"
              >
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Pricing
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ PRICING_TITLE }}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: {{ PLAN_1_NAME }},
                price: '$29',
                features: [
                  '10 Projects',
                  '5 Team Members',
                  'Basic Support',
                  '10GB Storage',
                ],
                popular: false,
              },
              {
                name: {{ PLAN_2_NAME }},
                price: '$79',
                features: [
                  'Unlimited Projects',
                  '20 Team Members',
                  'Priority Support',
                  '100GB Storage',
                  'Advanced Analytics',
                ],
                popular: true,
              },
              {
                name: {{ PLAN_3_NAME }},
                price: '$199',
                features: [
                  'Everything in Pro',
                  'Unlimited Team Members',
                  '24/7 Support',
                  'Unlimited Storage',
                  'Custom Integrations',
                ],
                popular: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 ${
                  plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-blue-600 to-violet-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="text-4xl font-bold text-gray-900 mb-6">
                  {plan.price}
                  <span className="text-lg text-gray-600">/mo</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-violet-500 text-white hover:shadow-soft-xl'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } hover:-translate-y-0.5`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-violet-500"
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">{{ CTA_TITLE }}</h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of teams already using {{ PROJECT_NAME }} to achieve{' '}
            {{ BUSINESS_GOALS }}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5">
              Start Free Trial
            </button>
            <button
              onClick={() => setShowDemo(true)}
              className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-white rounded-2xl shadow-soft-xl w-full max-w-3xl overflow-hidden animate-float">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                {{ DEMO_TITLE }}
              </h3>
              <button
                onClick={() => setShowDemo(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="relative w-full aspect-video bg-gray-100">
              {/* Placeholder for video; replace src with actual demo URL */}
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
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-500 text-white font-semibold hover:shadow-soft-xl hover:-translate-y-0.5 transition">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">{{ PROJECT_NAME }}</h3>
          <p className="text-white/70 mb-6">
            Empowering {{ TARGET_USERS }} worldwide.
          </p>
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {{ PROJECT_NAME }}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
