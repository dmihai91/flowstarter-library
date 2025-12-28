import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

interface HeroProps {
  heroBadgeText: string;
  heroTitle: string;
  projectDescription: string;
  heroValueProp: string;
  targetUsers: string;
  heroCtaText: string;
  heroSecondaryCta: string;
  statYears: string;
  statYearsLabel: string;
  statCustomers: string;
  statCustomersLabel: string;
  primaryIcon: React.ComponentType<{ className?: string }>;
  theme: {
    SPARKLE_COLOR: string;
    PRIMARY_TEXT_COLOR: string;
    CTA_BUTTON_GRADIENT: string;
  };
}

export function Hero({
  heroBadgeText,
  heroTitle,
  projectDescription,
  heroValueProp,
  targetUsers,
  heroCtaText,
  heroSecondaryCta,
  statYears,
  statYearsLabel,
  statCustomers,
  statCustomersLabel,
  primaryIcon: PrimaryIcon,
  theme,
}: HeroProps) {
  return (
    <section className="relative pt-15 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      <div className="max-w-5xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/40 px-4 py-2 rounded-full text-sm mb-8"
        >
          <Sparkles className={`h-4 w-4 ${theme.SPARKLE_COLOR}`} />
          <span className="text-white/90">{heroBadgeText}</span>
          <ArrowRight className="h-4 w-4 text-white/90" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
        >
          {heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {projectDescription} - {heroValueProp} for {targetUsers}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white ${theme.PRIMARY_TEXT_COLOR} hover:shadow-xl flex items-center justify-center`}
          >
            {heroCtaText}
            <ArrowRight className="ml-2 h-5 w-5" />
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 flex items-center justify-center"
          >
            <PrimaryIcon className="mr-2 h-5 w-5" />
            {heroSecondaryCta}
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-12"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{statYears}</div>
            <div className="text-sm text-white/70">{statYearsLabel}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-sm text-white/70">4.9/5 Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{statCustomers}</div>
            <div className="text-sm text-white/70">{statCustomersLabel}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

