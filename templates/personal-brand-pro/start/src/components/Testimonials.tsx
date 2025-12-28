import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface TestimonialsProps {
  results: {
    badge: string;
    title: string;
    testimonials: Array<{
      quote: string;
      name: string;
      title: string;
    }>;
  };
  theme: {
    resultsBadge: string;
    AVATAR_GRADIENT: string;
  };
}

export function Testimonials({ results, theme }: TestimonialsProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className={`inline-block ${theme.resultsBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
            {results.badge}
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {results.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {results.testimonials.map((testimonial, i) => (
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
                <div className={`w-12 h-12 ${theme.AVATAR_GRADIENT} rounded-full`}></div>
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
  );
}

