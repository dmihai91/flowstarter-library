import { motion } from 'framer-motion';
import { ArrowRight, Hammer, Sparkles, Wrench, LucideIcon } from 'lucide-react';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  price: string;
  color: string;
}

interface ServicesProps {
  servicesBadge: string;
  servicesTitle: string;
  servicesSubtitle: string;
  serviceCta: string;
  servicesViewAll: string;
  services: Service[];
  theme: {
    BADGE_BG_COLOR: string;
    BADGE_TEXT_COLOR: string;
    SERVICES_SECTION_BG: string;
    PRIMARY_TEXT_COLOR: string;
    PRIMARY_GRADIENT: string;
  };
}

export function Services({
  servicesBadge,
  servicesTitle,
  servicesSubtitle,
  serviceCta,
  servicesViewAll,
  services,
  theme,
}: ServicesProps) {
  return (
    <section id="services" className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.SERVICES_SECTION_BG}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className={`inline-block ${theme.BADGE_BG_COLOR} ${theme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
            {servicesBadge}
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {servicesTitle}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {servicesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8"
            >
              <div className={`flex items-center justify-center w-14 h-14 rounded-xl shadow-lg bg-gradient-to-tl ${item.color} text-white mb-6`}>
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className={`text-lg font-bold ${theme.PRIMARY_TEXT_COLOR}`}>{item.price}</span>
                <a href="#contact" className={`${theme.PRIMARY_TEXT_COLOR} font-semibold hover:opacity-80 transition-colors flex items-center gap-2`}>
                  {serviceCta} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold ${theme.PRIMARY_GRADIENT} text-white shadow-lg hover:shadow-xl transition-all`}
          >
            {servicesViewAll}
            <ArrowRight className="ml-2 h-5 w-5" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}

