import { motion } from 'framer-motion';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faq: {
    badge: string;
    title: string;
    items: FAQItem[];
  };
  theme: {
    faqBadge: string;
  };
}

export function FAQ({ faq, theme }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className={`inline-block ${theme.faqBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
            {faq.badge}
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            {faq.title}
          </h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700 border dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800">
          {faq.items.map((item, i) => {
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
      </div>
    </section>
  );
}

