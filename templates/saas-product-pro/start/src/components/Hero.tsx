import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Zap } from 'lucide-react';

interface HeroProps {
  projectName: string;
  projectDescription: string;
  targetUsers: string;
  businessGoals: string;
  heroUsersLabel: string;
  heroRatingLabel: string;
  heroUptimeLabel: string;
  theme: {
    button: string;
    buttonSecondary: string;
  };
}

export function Hero({
  projectName,
  projectDescription,
  targetUsers,
  businessGoals,
  heroUsersLabel,
  heroRatingLabel,
  heroUptimeLabel,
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
          <Zap className="h-4 w-4 text-white" />
          <span className="text-white/90">
            Trusted by 10,000+ teams worldwide
          </span>
          <ArrowRight className="h-4 w-4 text-white/90" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
        >
          {projectName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {projectDescription} - The ultimate platform for{' '}
          {targetUsers} to achieve {businessGoals}.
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
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.button} hover:shadow-xl flex items-center justify-center`}
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </motion.a>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md ${theme.buttonSecondary} hover:bg-white/20 flex items-center justify-center`}
          >
            <Play className="mr-2 h-5 w-5" />
            Watch Demo
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-12"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white">10K+</div>
            <div className="text-sm text-white/70">{heroUsersLabel}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">99.9%</div>
            <div className="text-sm text-white/70">{heroUptimeLabel}</div>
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
            <div className="text-sm text-white/70">{heroRatingLabel}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

