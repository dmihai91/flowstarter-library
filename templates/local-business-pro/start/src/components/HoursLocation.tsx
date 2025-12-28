import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';

interface HoursLocationProps {
  locationTitle: string;
  hoursTitle: string;
  hours1Days: string;
  hours1Time: string;
  hours2Days: string;
  hours2Time: string;
  hours3Days: string;
  hours3Time: string;
  theme: {
    BADGE_BG_COLOR: string;
    BADGE_TEXT_COLOR: string;
    HOURS_BG_COLOR: string;
    LOCATION_BG_COLOR: string;
    SECONDARY_TEXT_COLOR: string;
    GALLERY_GRADIENT: string;
  };
}

export function HoursLocation({
  locationTitle,
  hoursTitle,
  hours1Days,
  hours1Time,
  hours2Days,
  hours2Time,
  hours3Days,
  hours3Time,
  theme,
}: HoursLocationProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={`inline-block ${theme.BADGE_BG_COLOR} ${theme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              Visit Us
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">{locationTitle}</h2>
            
            <div className="space-y-6">
              <div className={`${theme.HOURS_BG_COLOR} rounded-xl p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <Clock className={`h-6 w-6 ${theme.BADGE_TEXT_COLOR}`} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{hoursTitle}</h3>
                </div>
                <div className="space-y-2 text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span>{hours1Days}</span>
                    <span className="font-semibold">{hours1Time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{hours2Days}</span>
                    <span className="font-semibold">{hours2Time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{hours3Days}</span>
                    <span className="font-semibold">{hours3Time}</span>
                  </div>
                </div>
              </div>

              <div className={`${theme.LOCATION_BG_COLOR} rounded-xl p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className={`h-6 w-6 ${theme.SECONDARY_TEXT_COLOR}`} />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Location</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  123 Main Street<br />
                  Downtown District<br />
                  Your City, ST 12345
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`${theme.GALLERY_GRADIENT} rounded-2xl p-1`}
          >
            <div className="bg-gray-200 dark:bg-gray-800 rounded-xl h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Map Location</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

