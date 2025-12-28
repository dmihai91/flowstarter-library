import { motion } from 'framer-motion';
import {
  Cloud,
  Code,
  Database,
  Figma,
  FileText,
  Github,
  Globe,
  Layers,
  MessageSquare,
  Slack,
  Trello,
  Zap,
  LucideIcon,
} from 'lucide-react';

interface Integration {
  icon: LucideIcon;
  name: string;
}

interface IntegrationsProps {
  integrations: Integration[];
}

export function Integrations({ integrations }: IntegrationsProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Integrations
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Works With Your Stack
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
            Seamlessly connect with 100+ tools and services you already use
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {integrations.map((integration, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center aspect-square gap-2"
            >
              <integration.icon className="h-10 w-10 text-white/80" />
              <span className="text-xs text-white/60 font-medium">
                {integration.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

