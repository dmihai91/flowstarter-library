import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

interface NewsletterProps {
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    cta: string;
    disclaimer: string;
  };
  theme: {
    newsletter: string;
  };
}

export function Newsletter({ newsletter, theme }: NewsletterProps) {
  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.newsletter}`}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white mb-4"
        >
          {newsletter.title}
        </motion.h2>
        <p className="text-xl text-white/90 mb-8">
          {newsletter.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder={newsletter.placeholder}
            className="px-6 py-4 rounded-xl w-full sm:w-96 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" />
            {newsletter.cta}
          </motion.button>
        </div>
        <p className="text-white/70 text-sm mt-4">
          {newsletter.disclaimer}
        </p>
      </div>
    </section>
  );
}

