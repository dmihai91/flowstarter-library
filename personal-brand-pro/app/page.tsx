'use client';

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
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Gradient Background */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 gradient-x">
        {/* Navigation */}
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <Link href="/" className="text-2xl font-bold text-white">
                {{ PROJECT_NAME }}
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link
                  href="/about"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {{ NAVIGATION_ABOUT }}
                </Link>
                <Link
                  href="/services"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {{ NAVIGATION_SERVICES }}
                </Link>
                <Link
                  href="/pricing"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {{ NAVIGATION_PRICING }}
                </Link>
                <Link
                  href="/contact"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {{ NAVIGATION_CONTACT }}
                </Link>
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl from-emerald-500 to-teal-400 text-white hover:shadow-soft-xl hover:-translate-y-0.5"
              >
                {{ NAVIGATION_GET_STARTED }}
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-15 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="max-w-5xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/40 px-4 py-2 rounded-full text-sm mb-8">
              <Star className="h-4 w-4 text-cyan-400" />
              <span className="text-white/90">
                {{ HERO_BADGE }}
              </span>
              <ArrowRight className="h-4 w-4 text-white/90" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              {{ HERO_TITLE }}
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              {{ HERO_SUBTITLE }}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:bg-gray-50 hover:shadow-soft-xl hover:-translate-y-0.5 flex items-center justify-center"
              >
                {{ HERO_CTA }}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 flex items-center justify-center"
              >
                <Rocket className="mr-2 h-5 w-5" />
                {{ HERO_LEARN_MORE }}
              </Link>
            </div>

            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-white/70">{{ HERO_CLIENTS_LABEL }}</div>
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
                <div className="text-sm text-white/70">4.9/5 Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10+</div>
                <div className="text-sm text-white/70">{{ HERO_EXPERIENCE_LABEL }}</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stats Section */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-soft-xl">
              <BarChart3 className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">500+</div>
              <div className="text-sm opacity-90">{{ STATS_CARDS_PROJECTS_LABEL }}</div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-400 to-emerald-500 p-6 rounded-2xl text-white shadow-soft-xl">
              <Users className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">250+</div>
              <div className="text-sm opacity-90">{{ STATS_CARDS_CLIENTS_LABEL }}</div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-orange-400 to-orange-500 p-6 rounded-2xl text-white shadow-soft-xl">
              <Award className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">50+</div>
              <div className="text-sm opacity-90">{{ STATS_CARDS_AWARDS_LABEL }}</div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 to-pink-500 p-6 rounded-2xl text-white shadow-soft-xl">
              <Clock className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="text-sm opacity-90">{{ YEARS_EXPERIENCE }}</div>
            </div>
          </div>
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

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {{ ABOUT_BADGE }}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                {{ ABOUT_BADGE }}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 10 years of experience serving {{ TARGET_USERS }},
                we've developed a proven track record of delivering exceptional
                results. Our mission is focused on {{ BUSINESS_GOALS }}.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We combine industry expertise with innovative strategies to help
                our clients not just meet, but exceed their business objectives.
              </p>
              <div className="space-y-4">
                {[
                  {{ ABOUT_CERT_1 }},
                  {{ ABOUT_CERT_2 }},
                  {{ ABOUT_CERT_3 }},
                  {{ ABOUT_CERT_4 }},
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6 text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-blue-600 to-cyan-500 text-white mx-auto mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  200%
                </div>
                <div className="text-sm text-gray-600">
                  Average ROI Increase
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6 text-center mt-8">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-emerald-500 to-teal-400 text-white mx-auto mb-4">
                  <Zap className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  90 Days
                </div>
                <div className="text-sm text-gray-600">
                  Average Time to Results
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6 text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-orange-500 to-yellow-500 text-white mx-auto mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  100%
                </div>
                <div className="text-sm text-gray-600">
                  Money-Back Guarantee
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6 text-center mt-8">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-cyan-400 to-blue-500 text-white mx-auto mb-4">
                  <Star className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  4.9/5
                </div>
                <div className="text-sm text-gray-600">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ SERVICES_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Solutions for {{ TARGET_USERS }}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tailored strategies and expert execution to help you achieve{' '}
              {{ BUSINESS_GOALS }}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: {{ SERVICE_1_TITLE }},
                description:
                  'Develop comprehensive business strategies that align with your goals and drive sustainable growth.',
                color: 'blue',
              },
              {
                icon: TrendingUp,
                title: {{ SERVICE_2_TITLE }},
                description:
                  'Identify and implement growth opportunities through data-driven insights and proven methodologies.',
                color: 'emerald',
              },
              {
                icon: Users,
                title: {{ SERVICE_3_TITLE }},
                description:
                  'Build high-performing teams with leadership training and organizational development programs.',
                color: 'purple',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 group"
              >
                <div
                  className={`icon-shape-${
                    service.color === 'blue'
                      ? 'primary'
                      : service.color === 'emerald'
                      ? 'success'
                      : 'info'
                  } mb-6 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href="/services"
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ RESULTS_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ RESULTS_TITLE }}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "Working with this team transformed our business completely.
                  The results exceeded all expectations and the support was
                  outstanding."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Sarah Johnson
                    </div>
                    <div className="text-sm text-gray-600">
                      CEO, TechStart Inc
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ PRICING_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ PRICING_TITLE }}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your needs. All plans include our
              satisfaction guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: {{ PLAN_1_NAME }},
                price: '$999',
                period: '/month',
                description: 'Perfect for individuals getting started',
                features: [
                  'Initial consultation',
                  '3 monthly strategy sessions',
                  'Email support',
                  'Resource library access',
                  'Basic analytics',
                ],
                color: 'blue',
                popular: false,
              },
              {
                name: {{ PLAN_2_NAME }},
                price: '$2,499',
                period: '/month',
                description: 'For growing businesses and teams',
                features: [
                  'Everything in Starter',
                  'Weekly strategy sessions',
                  'Priority support',
                  'Custom action plans',
                  'Advanced analytics',
                  'Direct phone access',
                ],
                color: 'purple',
                popular: true,
              },
              {
                name: {{ PLAN_3_NAME }},
                price: 'Custom',
                period: '',
                description: 'Tailored solutions for large organizations',
                features: [
                  'Everything in Professional',
                  'Unlimited sessions',
                  'Dedicated account manager',
                  'Custom integrations',
                  'On-site visits',
                  '24/7 support',
                ],
                color: 'emerald',
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 ${
                  plan.popular
                    ? 'ring-2 ring-purple-500 transform scale-105'
                    : ''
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                  <p className="text-gray-600 mt-2">{plan.description}</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block w-full text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            {{ NEWSLETTER_TITLE }}
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Subscribe to our newsletter for exclusive insights, industry trends,
            and actionable strategies delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-6 py-4 rounded-xl w-full sm:w-96 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Send className="h-5 w-5" />
              Subscribe Now
            </button>
          </form>
          <p className="text-white/70 text-sm mt-4">
            Join 10,000+ professionals already subscribed. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ FAQ_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {{ FAQ_TITLE }}
            </h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-slate-850"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">
                {{ CONTACT_TITLE }}
              </h2>
              <p className="text-lg text-white/80 mb-8">
                Let's discuss how we can help you achieve {{ BUSINESS_GOALS }}{' '}
                and take your business to the next level.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-blue-600 to-cyan-500 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Email</div>
                    <div className="text-white">
                      hello@{{ PROJECT_NAME_SLUG }}.com
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-emerald-500 to-teal-400 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Phone</div>
                    <div className="text-white">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-orange-500 to-yellow-500 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Location</div>
                    <div className="text-white">San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <Link
                  href="/contact"
                  className="w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl from-blue-500 to-violet-500 text-white hover:shadow-soft-xl hover:-translate-y-0.5 flex items-center justify-center"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Get in Touch
                </Link>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">{{ PROJECT_NAME }}</h3>
              <p className="text-white/70 mb-6">
                Expert services helping {{ TARGET_USERS }} achieve sustainable
                growth and success.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Strategic Planning
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Growth Optimization
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Team Development
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} {{ PROJECT_NAME }}. All rights
              reserved.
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
    {
      q: 'What results can I expect?',
      a: 'Most clients see measurable outcomes within 90 days of engagement.',
    },
    {
      q: 'Do you offer custom packages?',
      a: 'Yes—engagements are tailored to your goals, scope, and timeline.',
    },
    {
      q: 'How do we get started?',
      a: 'Book a discovery call to align on objectives and next steps.',
    },
    {
      q: 'What industries do you serve?',
      a: 'We work across SaaS, eCommerce, professional services, and more.',
    },
  ];
  return (
    <div className="divide-y divide-gray-200 border rounded-2xl">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <button
            key={i}
            onClick={() => setOpen(isOpen ? null : i)}
            className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">{item.q}</h3>
              <span
                className={`transition-transform ${
                  isOpen ? 'rotate-45' : ''
                } text-gray-400`}
              >
                +
              </span>
            </div>
            <div
              className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
                isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="mt-3 text-gray-600">{item.a}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
