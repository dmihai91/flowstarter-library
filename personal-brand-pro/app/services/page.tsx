'use client';

import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import Link from 'next/link';


export default function ServicesPage() {
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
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
                <Link href="/services" className="text-white font-semibold">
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

        <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {{ SERVICES_HERO_TITLE }}
            </h1>
            <p className="text-xl text-white/90">{{ SERVICES_HERO_SUBTITLE }}</p>
          </div>
        </section>
      </div>

      {/* Main Services */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Strategic Planning',
                color: 'from-blue-600 to-cyan-500',
                features: [
                  'Market Analysis',
                  'Growth Strategy',
                  'Competitive Positioning',
                  'Goal Setting',
                ],
              },
              {
                icon: TrendingUp,
                title: 'Growth Optimization',
                color: 'from-emerald-500 to-teal-400',
                features: [
                  'Revenue Growth',
                  'Process Improvement',
                  'Performance Metrics',
                  'ROI Tracking',
                ],
              },
              {
                icon: Users,
                title: 'Team Development',
                color: 'from-purple-600 to-pink-500',
                features: [
                  'Leadership Training',
                  'Team Building',
                  'Culture Development',
                  'Talent Management',
                ],
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8"
              >
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-xl shadow-lg bg-gradient-to-tl ${service.color} text-white mb-6`}
                >
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            {{ SERVICES_ADDITIONAL_TITLE }}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'Business Consulting',
                desc: 'Expert guidance on business strategy, operations, and growth opportunities.',
              },
              {
                icon: BarChart3,
                title: 'Analytics & Insights',
                desc: 'Data-driven insights to inform your business decisions and track progress.',
              },
              {
                icon: Zap,
                title: 'Digital Transformation',
                desc: 'Modernize your business with technology and process improvements.',
              },
              {
                icon: Target,
                title: 'Market Research',
                desc: 'In-depth market analysis to identify opportunities and competitive advantages.',
              },
            ].map((service, i) => (
              <div
                key={i}
                className="flex gap-6 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white shrink-0">
                  <service.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            {{ SERVICES_PROCESS_TITLE }}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Discovery',
                desc: 'Understand your needs and goals',
              },
              {
                step: '2',
                title: 'Strategy',
                desc: 'Develop a customized plan',
              },
              { step: '3', title: 'Execute', desc: 'Implement the solution' },
              {
                step: '4',
                title: 'Optimize',
                desc: 'Monitor and improve results',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">{{ SERVICES_CTA_TITLE }}</h2>
          <p className="text-xl text-white/90 mb-8">
            {{ SERVICES_CTA_SUBTITLE }}
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5"
          >
            {{ SERVICES_CTA_BUTTON }}
          </Link>
        </div>
      </section>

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
