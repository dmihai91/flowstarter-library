import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

interface ContactProps {
  contact: {
    title: string;
    subtitle: string;
    info: {
      email: { label: string; value: string };
      phone: { label: string; value: string };
      location: { label: string; value: string };
    };
    form: {
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      subject: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
      cta: string;
    };
  };
  theme: {
    contact: string;
    formFocus: string;
    formBtn: string;
  };
}

export function Contact({ contact, theme }: ContactProps) {
  const contactInfo = [
    {
      icon: Mail,
      label: contact.info.email.label,
      value: contact.info.email.value,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: Phone,
      label: contact.info.phone.label,
      value: contact.info.phone.value,
      color: 'from-emerald-500 to-teal-400',
    },
    {
      icon: MapPin,
      label: contact.info.location.label,
      value: contact.info.location.value,
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  return (
    <section
      id="contact"
      className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.contact}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-4xl font-bold mb-6">
              {contact.title}
            </h2>
            <p className="text-lg text-white/80 mb-8">
              {contact.subtitle}
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl ${item.color} text-white`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">{item.label}</div>
                    <div className="text-white">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {contact.form.name.label}
                  </label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${theme.formFocus} outline-none transition-colors`}
                    placeholder={contact.form.name.placeholder}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {contact.form.email.label}
                  </label>
                  <input
                    type="email"
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${theme.formFocus} outline-none transition-colors`}
                    placeholder={contact.form.email.placeholder}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {contact.form.subject.label}
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${theme.formFocus} outline-none transition-colors`}
                  placeholder={contact.form.subject.placeholder}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {contact.form.message.label}
                </label>
                <textarea
                  rows={5}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${theme.formFocus} outline-none transition-colors resize-none`}
                  placeholder={contact.form.message.placeholder}
                ></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg ${theme.formBtn} text-white hover:shadow-xl flex items-center justify-center`}
              >
                <Send className="mr-2 h-5 w-5" />
                {contact.form.cta}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

