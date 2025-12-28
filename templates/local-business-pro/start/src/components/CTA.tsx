import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

interface CTAProps {
  ctaTitle: string;
  ctaDescription: string;
  ctaButton1: string;
  ctaButton2: string;
  theme: {
    PRIMARY_GRADIENT: string;
    PRIMARY_TEXT_COLOR: string;
  };
}

export function CTA({ ctaTitle, ctaDescription, ctaButton1, ctaButton2, theme }: CTAProps) {
  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.PRIMARY_GRADIENT}`}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white mb-4"
        >
          {ctaTitle}
        </motion.h2>
        <p className="text-xl text-white/90 mb-8">
          {ctaDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 bg-white ${theme.PRIMARY_TEXT_COLOR} rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2`}
          >
            <Phone className="h-5 w-5" />
            {ctaButton1}
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            <Mail className="h-5 w-5" />
            {ctaButton2}
          </motion.a>
        </div>
      </div>
    </section>
  );
}

