import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';

interface NavigationProps {
  projectName: string;
  navServicesLabel: string;
  heroCtaText: string;
  theme: {
    CTA_BUTTON_GRADIENT: string;
  };
}

export function Navigation({ projectName, navServicesLabel, heroCtaText, theme }: NavigationProps) {
  return (
    <nav className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center py-6"
        >
          <Link to="/" className="text-2xl font-bold text-white">
            {projectName}
          </Link>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-white/90 hover:text-white transition-colors">About</a>
            <a href="#services" className="text-white/90 hover:text-white transition-colors">{navServicesLabel}</a>
            <a href="#gallery" className="text-white/90 hover:text-white transition-colors">Gallery</a>
            <a href="#contact" className="text-white/90 hover:text-white transition-colors">Contact</a>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a
              href="#contact"
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.CTA_BUTTON_GRADIENT} text-gray-900 hover:shadow-xl`}
            >
              {heroCtaText}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </nav>
  );
}

