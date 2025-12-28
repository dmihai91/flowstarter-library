import { motion } from 'framer-motion';
import { ArrowRight, Target, LucideIcon } from 'lucide-react';

interface Service {
  icon: string;
  title: string;
  description: string;
}

interface ServicesProps {
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: Service[];
    cta: string;
  };
  iconMap: Record<string, LucideIcon>;
  theme: {
    servicesBadge: string;
  };
}

export function Services({ services, iconMap, theme }: ServicesProps) {
  const colors = [
    'from-blue-600 to-cyan-500',
    'from-emerald-500 to-teal-400',
    'from-purple-600 to-pink-500',
  ];

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className={`inline-block ${theme.servicesBadge} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
            {services.badge}
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {services.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.items.map((service, i) => {
            const IconComponent = iconMap[service.icon] || Target;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8"
              >
                <div
                  className={`flex items-center justify-center w-14 h-14 rounded-xl shadow-lg bg-gradient-to-tl ${colors[i % colors.length]} text-white mb-6`}
                >
                  <IconComponent className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-2"
                >
                  {services.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

