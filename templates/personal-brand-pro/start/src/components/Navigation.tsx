import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';

interface NavigationProps {
  navigation: {
    brand: string;
    links: Array<{ label: string; href: string }>;
    cta: string;
  };
  theme: {
    cta: string;
  };
}

export function Navigation({ navigation, theme }: NavigationProps) {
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
            {navigation.brand}
          </Link>
          <div className="hidden md:flex space-x-8">
            {navigation.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="text-white/90 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#contact"
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.cta} text-white hover:shadow-xl`}
            >
              {navigation.cta}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </nav>
  );
}

