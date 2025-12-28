import { motion } from 'framer-motion';
import { ArrowRight, Rocket, Star } from 'lucide-react';

interface HeroProps {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
  };
  theme: {
    badge: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
}

export function Hero({ hero, theme }: HeroProps) {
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
          <Star className={`h-4 w-4 ${theme.badge}`} />
          <span className="text-white/90">{hero.badge}</span>
          <ArrowRight className="h-4 w-4 text-white/90" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {hero.subtitle}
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
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.primaryBtn} hover:shadow-xl flex items-center justify-center`}
          >
            {hero.primaryCta}
            <ArrowRight className="ml-2 h-5 w-5" />
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md ${theme.secondaryBtn} text-white hover:bg-white/20 flex items-center justify-center`}
          >
            <Rocket className="mr-2 h-5 w-5" />
            {hero.secondaryCta}
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-12"
        >
          {hero.stats.map((stat, i) => (
            <div key={i} className="text-center">
              {stat.label === 'Rating' ? (
                <>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <div className="text-sm text-white/70">{stat.value} {stat.label}</div>
                </>
              ) : (
                <>
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

