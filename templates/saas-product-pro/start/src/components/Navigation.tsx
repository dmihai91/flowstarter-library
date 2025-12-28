import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';

interface NavigationProps {
  projectName: string;
  theme: {
    button: string;
  };
}

export function Navigation({ projectName, theme }: NavigationProps) {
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
            <a
              href="#features"
              className="text-white/90 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-white/90 hover:text-white transition-colors"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="text-white/90 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#contact"
              className="text-white/90 hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-white/90 hover:text-white transition-colors hidden md:block"
            >
              Sign In
            </a>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="#contact"
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.button} hover:shadow-xl`}
              >
                Start Free Trial
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}

