import { motion } from 'framer-motion';
import { Mail, Rocket } from 'lucide-react';

interface CTAProps {
  ctaTitle: string;
  projectName: string;
  theme: {
    cta: string;
    button: string;
    buttonSecondary: string;
  };
}

export function CTA({ ctaTitle, projectName, theme }: CTAProps) {
  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.cta}`}>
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
          Join thousands of teams already using {projectName} to build
          better products faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.button} hover:shadow-xl flex items-center justify-center gap-2`}
          >
            <Rocket className="h-5 w-5" />
            Start Free Trial
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md ${theme.buttonSecondary} hover:bg-white/20 flex items-center justify-center gap-2`}
          >
            <Mail className="h-5 w-5" />
            Contact Sales
          </motion.a>
        </div>
        <p className="text-white/70 text-sm mt-6">
          No credit card required • 14-day free trial • Cancel anytime
        </p>
      </div>
    </section>
  );
}

