import { createFileRoute, Link } from '@tanstack/react-router';
import { CheckCircle, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';

export const Route = createFileRoute('/pricing')({
  component: PricingPage,
});

function PricingPage() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const plans = useMemo(
    () => [
      {
        name: 'Starter',
        monthlyPrice: 999,
        description: 'Perfect for getting started',
        features: [
          { name: 'Initial Consultation', included: true },
          { name: 'Monthly Strategy Sessions', included: true },
          { name: 'Email Support', included: true },
          { name: 'Basic Analytics', included: true },
          { name: 'Priority Support', included: false },
          { name: 'Custom Solutions', included: false },
        ],
        cta: 'Get Started',
        popular: false,
      },
      {
        name: 'Professional',
        monthlyPrice: 2499,
        description: 'For growing businesses',
        features: [
          { name: 'Everything in Starter', included: true },
          { name: 'Weekly Strategy Sessions', included: true },
          { name: 'Priority Support', included: true },
          { name: 'Advanced Analytics', included: true },
          { name: 'Quarterly Reviews', included: true },
          { name: 'Custom Solutions', included: false },
        ],
        cta: 'Get Started',
        popular: true,
      },
      {
        name: 'Enterprise',
        monthlyPrice: null as unknown as number,
        description: 'For large organizations',
        features: [
          { name: 'Everything in Professional', included: true },
          { name: 'Daily Support', included: true },
          { name: 'Custom Solutions', included: true },
          { name: 'Dedicated Account Manager', included: true },
          { name: 'SLA Guarantee', included: true },
          { name: '24/7 Support', included: true },
        ],
        cta: 'Contact Sales',
        popular: false,
      },
    ],
    []
  );

  const getDisplayPrice = (plan: {
    name: string;
    monthlyPrice: number | null;
  }) => {
    if (plan.monthlyPrice === null) return 'Custom';
    const monthly = plan.monthlyPrice;
    if (billing === 'monthly') return `$${monthly}`;
    const annualPerMonth = Math.round((monthly * 12 * 0.8) / 1); // 20% off billed annually
    return `$${annualPerMonth}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <Link to="/" className="text-2xl font-bold text-white">
                {{ PROJECT_NAME }}
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link
                  to="/about"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/services"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Services
                </Link>
                <Link to="/pricing" className="text-white font-semibold">
                  Pricing
                </Link>
                <Link
                  to="/contact"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </div>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl from-emerald-500 to-teal-400 text-white hover:shadow-soft-xl hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        <section className="relative pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            >
              {{ PRICING_TITLE }}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 px-2"
            >
              Choose the plan that fits your needs. All plans include our core
              services.
            </motion.p>

            {/* Billing Toggle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white/10 border border-white/40 rounded-full px-2 sm:px-3 py-2 backdrop-blur-md"
            >
              <button
                onClick={() => setBilling('monthly')}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  billing === 'monthly'
                    ? 'bg-white text-blue-700 shadow'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('annual')}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  billing === 'annual'
                    ? 'bg-white text-blue-700 shadow'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Annual
              </button>
              <span className="text-emerald-200 text-xs font-semibold px-2 sm:px-0 sm:ml-2">
                {{ SAVE_ANNUAL }}
              </span>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Pricing Cards */}
      <section className="relative -mt-12 sm:-mt-16 px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 md:mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-4 sm:p-6 md:p-8 relative ${
                  plan.popular ? 'ring-2 ring-blue-500 sm:scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl sm:text-5xl font-bold text-gray-900">
                      {getDisplayPrice(plan as any)}
                    </span>
                    <span className="text-gray-600 ml-2 text-base sm:text-lg">
                      /mo
                    </span>
                  </div>
                  {billing === 'annual' && plan.name !== 'Enterprise' && (
                    <div className="mt-2 text-xs font-semibold inline-flex items-center gap-2 text-emerald-600">
                      <span className="inline-block px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200">
                        {{ BILLED_ANNUALLY }}
                      </span>
                    </div>
                  )}
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {plan.features.map((feature, j) => (
                    <li
                      key={j}
                      className="flex items-start sm:items-center gap-2 sm:gap-3"
                    >
                      {feature.included ? (
                        <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500 shrink-0 mt-0.5 sm:mt-0" />
                      ) : (
                        <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300 shrink-0 mt-0.5 sm:mt-0" />
                      )}
                      <span
                        className={`text-sm sm:text-base ${
                          feature.included ? 'text-gray-700' : 'text-gray-400'
                        }`}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block w-full px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 shadow-lg text-center ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-soft-xl'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } hover:-translate-y-0.5`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-10 md:mb-12 text-center px-2"
          >
            Frequently Asked Questions
          </motion.h2>
          <FAQ />
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 px-2"
          >
            Not Sure Which Plan is Right?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 px-2"
          >
            Let's talk! We'll help you find the perfect solution for your needs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 shadow-lg bg-white text-blue-600 hover:shadow-soft-xl hover:-translate-y-0.5"
            >
              Schedule a Call
            </Link>
          </motion.div>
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

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      q: 'Can I change plans later?',
      a: 'Yes, you can upgrade or downgrade your plan at any time.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards and bank transfers.',
    },
    {
      q: 'Is there a contract?',
      a: 'No long-term contracts. You can cancel anytime with 30 days notice.',
    },
    {
      q: 'Do you offer custom solutions?',
      a: 'Yes! Contact us for enterprise and custom solutions tailored to your needs.',
    },
  ];
  return (
    <div className="divide-y divide-gray-200 border rounded-2xl">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setOpen(isOpen ? null : i)}
            className="w-full text-left p-4 sm:p-6 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors hover:bg-gray-50"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 pr-2">
                {item.q}
              </h3>
              <span
                className={`transition-transform shrink-0 text-xl sm:text-2xl ${
                  isOpen ? 'rotate-45' : ''
                } text-gray-400`}
              >
                +
              </span>
            </div>
            <motion.div
              initial={false}
              animate={{
                height: isOpen ? 'auto' : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="mt-3 text-sm sm:text-base text-gray-600">
                {item.a}
              </p>
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
