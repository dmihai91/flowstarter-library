import { motion } from 'framer-motion';
import { BarChart3, LucideIcon } from 'lucide-react';

interface StatsCard {
  icon: string;
  value: string;
  label: string;
  color: string;
}

interface StatsProps {
  statsCards: StatsCard[];
  iconMap: Record<string, LucideIcon>;
}

export function Stats({ statsCards, iconMap }: StatsProps) {
  const colors = [
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-400',
    'from-orange-500 to-yellow-500',
    'from-purple-500 to-pink-500'
  ];

  return (
    <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statsCards.map((stat, i) => {
            const IconComponent = iconMap[stat.icon] || BarChart3;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative overflow-hidden bg-gradient-to-br ${colors[i % colors.length]} p-6 rounded-2xl text-white shadow-xl`}
              >
                <IconComponent className="h-10 w-10 mb-3 opacity-90" />
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

