import { motion } from 'framer-motion';
import { Globe, Shield, Users, Zap, LucideIcon } from 'lucide-react';

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

interface StatsProps {
  stats: Stat[];
  getStatColor: (i: number) => string;
}

export function Stats({ stats, getStatColor }: StatsProps) {
  return (
    <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`relative overflow-hidden bg-gradient-to-br ${getStatColor(i)} p-6 rounded-2xl text-white shadow-xl`}
            >
              <stat.icon className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

