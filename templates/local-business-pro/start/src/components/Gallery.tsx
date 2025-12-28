import { motion } from 'framer-motion';
import { ArrowRight, Bath, Building2, Flower2, Grid3X3, Hammer, Home, TreeDeciduous, UtensilsCrossed, LucideIcon } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  icon: LucideIcon;
  featured?: boolean;
}

interface GalleryProps {
  galleryTitle: string;
  gallerySubtitle: string;
  projects: Project[];
  theme: {
    GALLERY_GRADIENT: string;
  };
}

export function Gallery({ galleryTitle, gallerySubtitle, projects, theme }: GalleryProps) {
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Portfolio
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            {galleryTitle}
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            {gallerySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {projects.map((project, i) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${project.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <div className="aspect-square w-full h-full relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900" />
                  <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />
                  <div className={`absolute inset-0 ${theme.GALLERY_GRADIENT} opacity-30 mix-blend-overlay`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-black/40 backdrop-blur-md border border-white/10 text-white/90 px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`${project.featured ? 'w-24 h-24' : 'w-16 h-16'} rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300`}>
                      <IconComponent className={`${project.featured ? 'h-12 w-12' : 'h-7 w-7'} text-white/60 group-hover:text-white/90 transition-colors`} />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className={`text-white font-semibold ${project.featured ? 'text-xl' : 'text-sm'} mb-1`}>{project.title}</h3>
                    <p className="text-white/60 text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View details <ArrowRight className="h-3 w-3" />
                    </p>
                  </div>
                  
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/20 transition-colors duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-xl font-medium hover:bg-white/10 transition-all"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}

