import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  Mail,
  ShoppingBag,
  Star,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600">
        {/* Navigation */}
        <nav className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="text-2xl font-bold text-white">
                {{ PROJECT_NAME }}
              </div>
              <div className="hidden md:flex space-x-8">
                <a
                  href="#about"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  About
                </a>
                <a
                  href="#menu"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Menu
                </a>
                <a
                  href="#contact"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </div>
              <button className="px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-orange-600 hover:shadow-soft-xl hover:-translate-y-0.5">
                Book Now
              </button>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative pt-15 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="max-w-5xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/40 px-4 py-2 rounded-full text-sm mb-8">
              <Star className="h-4 w-4 text-orange-400" />
              <span className="text-white/90">
                Award-winning local favorite
              </span>
              <ArrowRight className="h-4 w-4 text-white/90" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              {{ HERO_TITLE }}
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              {{ PROJECT_DESCRIPTION }} - Serving {{ TARGET_USERS }} with
              excellence and passion for over a decade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-orange-600 hover:shadow-soft-xl hover:-translate-y-0.5 flex items-center justify-center">
                <Calendar className="mr-2 h-5 w-5" />
                Book Table
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border border-white/40 text-white hover:bg-white/20 flex items-center justify-center">
                <UtensilsCrossed className="mr-2 h-5 w-5" />
                View Menu
              </button>
            </div>

            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10k+</div>
                <div className="text-sm text-white/70">
                  {{ HERO_CUSTOMERS_LABEL }}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">4.9</div>
                <div className="text-sm text-white/70">
                  {{ HERO_RATING_LABEL }}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">15+</div>
                <div className="text-sm text-white/70">
                  {{ HERO_YEARS_LABEL }}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stats */}
      <section className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              value: '10k+',
              label: '{{ HERO_CUSTOMERS_LABEL }}',
              color: 'from-orange-400 to-orange-500',
            },
            {
              icon: Star,
              value: '4.9',
              label: '{{ HERO_RATING_LABEL }}',
              color: 'from-emerald-400 to-emerald-500',
            },
            {
              icon: UtensilsCrossed,
              value: '50+',
              label: '{{ STATS_CARDS_MENU_LABEL }}',
              color: 'from-blue-500 to-blue-600',
            },
            {
              icon: Calendar,
              value: '7',
              label: '{{ STATS_CARDS_DAYS_LABEL }}',
              color: 'from-purple-600 to-pink-500',
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-soft-xl`}
            >
              <stat.icon className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Logos */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-soft-xl p-8 hover-tilt">
            <div className="text-center mb-6">
              <p className="text-sm uppercase tracking-wider text-gray-500">
                {{ TRUST_TRUSTED_BY }}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center opacity-80">
              <img
                src="/img/small-logos/logo-spotify.svg"
                alt="Logo"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-slack.svg"
                alt="Logo"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-atlassian.svg"
                alt="Logo"
                className="h-8"
              />
              <img
                src="/img/small-logos/logo-invision.svg"
                alt="Logo"
                className="h-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Why Choose {{ PROJECT_NAME }}?
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ WHY_CHOOSE_US_TITLE }}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We combine exceptional flavors, warm hospitality, and seamless
              convenience to keep {{ TARGET_USERS }} coming back.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: UtensilsCrossed,
                title: 'Chef‑Crafted Menu',
                desc: 'Fresh, seasonal ingredients and signature dishes',
              },
              {
                icon: Star,
                title: '4.9/5 Rated',
                desc: 'Hundreds of 5‑star reviews from happy customers',
              },
              {
                icon: Clock,
                title: 'Fast Service',
                desc: 'Average table time under 10 minutes for lunch',
              },
              {
                icon: Calendar,
                title: 'Easy Reservations',
                desc: 'Book online in seconds, no wait times',
              },
              {
                icon: Users,
                title: 'Group Friendly',
                desc: 'Perfect for families, teams, and special events',
              },
              {
                icon: CheckCircle,
                title: 'Quality Guarantee',
                desc: 'Your satisfaction is our priority—every time',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-8 hover-tilt"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg bg-gradient-to-tl from-orange-500 to-yellow-500 text-white mb-6">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Our Menu
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ MENU_TITLE }}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center">
                  <ShoppingBag className="h-16 w-16 text-orange-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Item {i}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Delicious and carefully crafted.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">
                      $25
                    </span>
                    <button className="text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-2">
                      Order <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ TESTIMONIALS_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {{ TESTIMONIALS_TITLE }}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex P.',
                role: 'Local Guide',
                quote:
                  'Best spot in town—every dish is a hit and the staff are fantastic.',
              },
              {
                name: 'Maria G.',
                role: 'Food Blogger',
                quote:
                  'A premium experience without the pretense. Highly recommend the signature menu.',
              },
              {
                name: 'Chris R.',
                role: 'Regular',
                quote:
                  'Fast, friendly, and consistently excellent. Our go‑to for family nights.',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-soft-xl hover:shadow-blur transition-all duration-300 p-6 hover-tilt"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{{ TESTIMONIAL_QUOTE }}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 animate-float" />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {{ TESTIMONIAL_NAME }}
                    </div>
                    <div className="text-sm text-gray-600">
                      {{ TESTIMONIAL_ROLE }}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              {{ FAQ_BADGE }}
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {{ FAQ_TITLE }}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: 'Do you accept walk‑ins?',
                a: 'Yes! We welcome walk‑ins. For peak hours, we recommend booking ahead.',
              },
              {
                q: 'Do you offer catering?',
                a: 'We do. Contact us to plan your event menu and service.',
              },
              {
                q: 'Are you family friendly?',
                a: 'Absolutely. High chairs and group seating available.',
              },
              {
                q: 'Dietary options?',
                a: 'We offer vegetarian, vegan, and gluten‑free options—ask our staff.',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-soft-sm hover-tilt"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {f.q}
                </h3>
                <p className="text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-500 to-rose-500 gradient-x">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Reserve Your Table at {{ PROJECT_NAME }}
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Join thousands of {{ TARGET_USERS }} who love our premium, local
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-white text-orange-600 hover:shadow-soft-xl hover:-translate-y-0.5">
              Book Now
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg backdrop-blur-md bg-white/10 border-2 border-white/30 text-white hover:bg-white/20">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-slate-850"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              {{ CONTACT_TITLE }}
            </h2>
            <p className="text-lg text-white/80">
              Questions? We'd love to hear from you!
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-soft-xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Name"
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none"
              ></textarea>
              <button className="w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg bg-gradient-to-tl from-orange-500 to-yellow-500 text-white hover:shadow-soft-xl hover:-translate-y-0.5 flex items-center justify-center">
                <Mail className="mr-2 h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">{{ PROJECT_NAME }}</h3>
          <p className="text-white/70 mb-6">
            Serving {{ TARGET_USERS }} with excellence.
          </p>
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {{ PROJECT_NAME }}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
