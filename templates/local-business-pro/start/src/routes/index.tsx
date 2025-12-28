import { createFileRoute } from '@tanstack/react-router';
import {
  Award,
  Bath,
  Building2,
  Clock,
  Flower2,
  Grid3X3,
  Hammer,
  Heart,
  Home,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  TreeDeciduous,
  Users,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { Gallery } from '../components/Gallery';
import { CTA } from '../components/CTA';
import { HoursLocation } from '../components/HoursLocation';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

// Placeholder Constants
const PROJECT_NAME = "Local Biz Pro";
const HERO_TITLE = "Quality Service You Can Trust";
const HERO_BADGE_TEXT = "Voted #1 in the City";
const PROJECT_DESCRIPTION = "Professional services for your home and business";
const HERO_VALUE_PROP = "Exceptional results";
const TARGET_USERS = "homeowners";
const HERO_CTA_TEXT = "Get a Quote";
const HERO_SECONDARY_CTA = "Our Services";
const STAT_YEARS = "15+";
const STAT_YEARS_LABEL = "Years Experience";
const STAT_CUSTOMERS = "2,500+";
const STAT_CUSTOMERS_LABEL = "Happy Clients";
const STAT_AWARDS = "12";
const ABOUT_TITLE = "Our Story";
const ABOUT_DESCRIPTION_1 = "Founded with a passion for quality craftsmanship, we have been serving the community for over a decade.";
const BUSINESS_GOALS = "your satisfaction";
const ABOUT_COMMITMENT = "exceeding expectations";
const SERVICES_BADGE = "What We Do";
const SERVICES_TITLE = "Our Services";
const SERVICES_SUBTITLE = "Comprehensive solutions tailored to your specific needs.";
const SERVICE_CTA = "Learn More";
const SERVICES_VIEW_ALL = "View All Services";
const TESTIMONIALS_BADGE = "Testimonials";
const TESTIMONIALS_TITLE = "What Our Clients Say";
const GALLERY_TITLE = "Our Portfolio";
const GALLERY_SUBTITLE = "Browse through our recent projects and see the quality of our work.";
const CTA_TITLE = "Ready to start your project?";
const CTA_DESCRIPTION = "Contact us today for a free consultation and estimate.";
const CTA_BUTTON_1 = "Call Us Now";
const CTA_BUTTON_2 = "Email Us";
const LOCATION_TITLE = "Visit Us";
const HOURS_TITLE = "Business Hours";
const HOURS_1_DAYS = "Mon - Fri";
const HOURS_1_TIME = "8:00 AM - 6:00 PM";
const HOURS_2_DAYS = "Saturday";
const HOURS_2_TIME = "9:00 AM - 4:00 PM";
const HOURS_3_DAYS = "Sunday";
const HOURS_3_TIME = "Closed";
const CONTACT_TITLE = "Get in Touch";
const CONTACT_DESCRIPTION = "We'd love to hear from you. Fill out the form below or reach out directly.";
const FORM_FIELD_2_LABEL = "Email";
const FORM_FIELD_2_TYPE = "email";
const FORM_FIELD_2_PLACEHOLDER = "you@example.com";
const FORM_FIELD_3_LABEL = "Message";
const FORM_FIELD_3_PLACEHOLDER = "Tell us about your project...";
const FORM_SUBMIT_TEXT = "Send Message";
const FOOTER_DESCRIPTION = "Providing top-notch services to our community since 2008.";
const FOOTER_CONTACT_LINK = "Contact Us";
const NAV_SERVICES_LABEL = "Services";
const PROJECT_NAME_SLUG = "local-biz";

// Business Icons
const BusinessIcons = {
  primary: Hammer,
  secondary: Wrench,
  accent: Star,
};

export const Route = createFileRoute('/')({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>) => ({
    theme: (search.theme as string) || 'modern',
  }),
});

function HomePage() {
  const { theme } = Route.useSearch();

  const themes: Record<string, any> = {
    modern: {
      HERO_GRADIENT: 'bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 dark:from-blue-900 dark:via-indigo-950 dark:to-violet-950',
      SPARKLE_COLOR: 'text-cyan-400',
      PRIMARY_TEXT_COLOR: 'text-blue-600',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-cyan-400 to-emerald-400',
      BADGE_BG_COLOR: 'bg-blue-100 dark:bg-blue-900/30',
      BADGE_TEXT_COLOR: 'text-blue-600 dark:text-blue-400',
      HOURS_BG_COLOR: 'bg-blue-50 dark:bg-blue-900/20',
      LOCATION_BG_COLOR: 'bg-indigo-50 dark:bg-indigo-900/20',
      SECONDARY_TEXT_COLOR: 'text-indigo-600 dark:text-indigo-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      SERVICES_SECTION_BG: 'bg-slate-50 dark:bg-slate-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-blue-600 to-indigo-600',
      PRIMARY_GRADIENT_TL: 'from-blue-600 to-indigo-600',
      TESTIMONIAL_BADGE_BG: 'bg-indigo-100 dark:bg-indigo-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-indigo-600 dark:text-indigo-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-blue-400 to-indigo-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    },
    vibrant: {
      HERO_GRADIENT: 'bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-500 dark:from-rose-900 dark:via-orange-900 dark:to-amber-900',
      SPARKLE_COLOR: 'text-yellow-300',
      PRIMARY_TEXT_COLOR: 'text-rose-600',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-yellow-400 to-orange-500',
      BADGE_BG_COLOR: 'bg-rose-100 dark:bg-rose-900/30',
      BADGE_TEXT_COLOR: 'text-rose-600 dark:text-rose-400',
      HOURS_BG_COLOR: 'bg-rose-50 dark:bg-rose-900/20',
      LOCATION_BG_COLOR: 'bg-orange-50 dark:bg-orange-900/20',
      SECONDARY_TEXT_COLOR: 'text-orange-600 dark:text-orange-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-rose-500 to-orange-500',
      SERVICES_SECTION_BG: 'bg-orange-50/30 dark:bg-gray-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-rose-500 to-orange-500',
      PRIMARY_GRADIENT_TL: 'from-rose-500 to-orange-500',
      TESTIMONIAL_BADGE_BG: 'bg-orange-100 dark:bg-orange-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-orange-600 dark:text-orange-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-rose-400 to-orange-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-rose-500 focus:border-rose-500',
    },
    forest: {
      HERO_GRADIENT: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 dark:from-emerald-900 dark:via-green-950 dark:to-teal-950',
      SPARKLE_COLOR: 'text-lime-300',
      PRIMARY_TEXT_COLOR: 'text-emerald-700',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-lime-400 to-green-500',
      BADGE_BG_COLOR: 'bg-emerald-100 dark:bg-emerald-900/30',
      BADGE_TEXT_COLOR: 'text-emerald-700 dark:text-emerald-400',
      HOURS_BG_COLOR: 'bg-emerald-50 dark:bg-emerald-900/20',
      LOCATION_BG_COLOR: 'bg-green-50 dark:bg-green-900/20',
      SECONDARY_TEXT_COLOR: 'text-green-700 dark:text-green-400',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-emerald-600 to-green-600',
      SERVICES_SECTION_BG: 'bg-stone-50 dark:bg-stone-900',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-emerald-600 to-green-600',
      PRIMARY_GRADIENT_TL: 'from-emerald-600 to-green-600',
      TESTIMONIAL_BADGE_BG: 'bg-green-100 dark:bg-green-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-green-700 dark:text-green-400',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-emerald-400 to-green-500',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
    },
    midnight: {
      HERO_GRADIENT: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
      SPARKLE_COLOR: 'text-indigo-300',
      PRIMARY_TEXT_COLOR: 'text-indigo-900',
      CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-indigo-400 to-purple-500',
      BADGE_BG_COLOR: 'bg-indigo-100 dark:bg-indigo-900/30',
      BADGE_TEXT_COLOR: 'text-indigo-800 dark:text-indigo-300',
      HOURS_BG_COLOR: 'bg-slate-100 dark:bg-slate-800',
      LOCATION_BG_COLOR: 'bg-zinc-100 dark:bg-zinc-800',
      SECONDARY_TEXT_COLOR: 'text-slate-700 dark:text-slate-300',
      GALLERY_GRADIENT: 'bg-gradient-to-br from-slate-800 to-indigo-900',
      SERVICES_SECTION_BG: 'bg-gray-100 dark:bg-black',
      PRIMARY_GRADIENT: 'bg-gradient-to-r from-slate-800 to-indigo-900',
      PRIMARY_GRADIENT_TL: 'from-slate-800 to-indigo-900',
      TESTIMONIAL_BADGE_BG: 'bg-purple-100 dark:bg-purple-900/30',
      TESTIMONIAL_BADGE_TEXT: 'text-purple-800 dark:text-purple-300',
      AVATAR_GRADIENT: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      FORM_FOCUS_RING: 'focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500',
    }
  };

  const currentTheme = themes[theme] || themes.modern;

  // Stats data
  const stats = [
    { icon: BusinessIcons.primary, value: STAT_YEARS, label: STAT_YEARS_LABEL, color: 'from-blue-500 to-blue-600' },
    { icon: Users, value: STAT_CUSTOMERS, label: STAT_CUSTOMERS_LABEL, color: 'from-emerald-400 to-emerald-500' },
    { icon: Award, value: STAT_AWARDS, label: 'Awards Won', color: 'from-purple-500 to-pink-500' },
    { icon: Clock, value: '24/7', label: 'Support', color: 'from-orange-400 to-orange-500' },
  ];

  // About metrics
  const aboutMetrics = [
    { icon: Hammer, value: '500+', label: 'Projects Done', color: 'from-green-500 to-emerald-500' },
    { icon: Heart, value: STAT_YEARS, label: 'Years of Passion', color: 'from-rose-500 to-pink-500' },
    { icon: Award, value: STAT_AWARDS, label: 'Industry Awards', color: 'from-amber-500 to-orange-500' },
    { icon: Star, value: '4.9/5', label: 'Customer Rating', color: 'from-yellow-400 to-amber-400' },
  ];

  const certifications = ['Licensed & Insured', 'Experienced Team', 'Satisfaction Guaranteed'];

  // Services data
  const services = [
    { icon: Hammer, title: 'Installation', description: 'Expert installation services for all your needs.', price: 'Custom Quote', color: 'from-blue-500 to-cyan-500' },
    { icon: Wrench, title: 'Repair', description: 'Fast and reliable repairs to get you back on track.', price: 'From $99', color: 'from-emerald-500 to-teal-500' },
    { icon: Sparkles, title: 'Maintenance', description: 'Regular maintenance to ensure longevity.', price: 'Monthly Plans', color: 'from-purple-500 to-pink-500' },
  ];

  // Testimonials data
  const testimonials = [
    { name: 'John Doe', role: 'Homeowner', quote: 'Excellent service! Highly recommended.' },
    { name: 'Jane Smith', role: 'Business Owner', quote: 'Professional and timely. Will use again.' },
    { name: 'Mike Johnson', role: 'Developer', quote: 'Great attention to detail and quality.' },
  ];

  // Gallery projects
  const projects = [
    { title: 'Kitchen Remodel', category: 'Interior', icon: UtensilsCrossed, featured: true },
    { title: 'Deck Build', category: 'Outdoor', icon: TreeDeciduous },
    { title: 'Bathroom', category: 'Interior', icon: Bath },
    { title: 'Landscaping', category: 'Outdoor', icon: Flower2 },
    { title: 'Office Space', category: 'Commercial', icon: Building2 },
    { title: 'Home Addition', category: 'Construction', icon: Home, featured: true },
    { title: 'Flooring', category: 'Interior', icon: Grid3X3 },
    { title: 'Roofing', category: 'Exterior', icon: Hammer },
  ];

  // FAQ items
  const faqItems = [
    { q: 'How do I get started?', a: 'Simply contact us for a free quote, and we will guide you through the process.' },
    { q: 'Are you licensed and insured?', a: 'Yes, we are fully licensed and insured for your peace of mind.' },
    { q: 'What areas do you serve?', a: 'We serve the greater metropolitan area and surrounding suburbs.' },
    { q: 'Do you offer warranties?', a: 'Yes, we stand behind our work with comprehensive warranties on labor and materials.' },
  ];

  // Contact info
  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', color: 'from-blue-500 to-cyan-500' },
    { icon: Mail, label: 'Email', value: `hello@${PROJECT_NAME_SLUG}.com`, color: 'from-emerald-500 to-teal-400' },
    { icon: MapPin, label: 'Location', value: '123 Main Street, Downtown', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section with Navigation */}
      <div className={currentTheme.HERO_GRADIENT}>
        <Navigation
          projectName={PROJECT_NAME}
          navServicesLabel={NAV_SERVICES_LABEL}
          heroCtaText={HERO_CTA_TEXT}
          theme={currentTheme}
        />
        <Hero
          heroBadgeText={HERO_BADGE_TEXT}
          heroTitle={HERO_TITLE}
          projectDescription={PROJECT_DESCRIPTION}
          heroValueProp={HERO_VALUE_PROP}
          targetUsers={TARGET_USERS}
          heroCtaText={HERO_CTA_TEXT}
          heroSecondaryCta={HERO_SECONDARY_CTA}
          statYears={STAT_YEARS}
          statYearsLabel={STAT_YEARS_LABEL}
          statCustomers={STAT_CUSTOMERS}
          statCustomersLabel={STAT_CUSTOMERS_LABEL}
          primaryIcon={BusinessIcons.primary}
          theme={currentTheme}
        />
      </div>

      <Stats stats={stats} />

      <About
        aboutTitle={ABOUT_TITLE}
        aboutDescription1={ABOUT_DESCRIPTION_1}
        businessGoals={BUSINESS_GOALS}
        aboutCommitment={ABOUT_COMMITMENT}
        certifications={certifications}
        metrics={aboutMetrics}
        theme={currentTheme}
      />

      <Services
        servicesBadge={SERVICES_BADGE}
        servicesTitle={SERVICES_TITLE}
        servicesSubtitle={SERVICES_SUBTITLE}
        serviceCta={SERVICE_CTA}
        servicesViewAll={SERVICES_VIEW_ALL}
        services={services}
        theme={currentTheme}
      />

      <Testimonials
        testimonialsBadge={TESTIMONIALS_BADGE}
        testimonialsTitle={TESTIMONIALS_TITLE}
        testimonials={testimonials}
        theme={currentTheme}
      />

      <Gallery
        galleryTitle={GALLERY_TITLE}
        gallerySubtitle={GALLERY_SUBTITLE}
        projects={projects}
        theme={currentTheme}
      />

      <CTA
        ctaTitle={CTA_TITLE}
        ctaDescription={CTA_DESCRIPTION}
        ctaButton1={CTA_BUTTON_1}
        ctaButton2={CTA_BUTTON_2}
        theme={currentTheme}
      />

      <HoursLocation
        locationTitle={LOCATION_TITLE}
        hoursTitle={HOURS_TITLE}
        hours1Days={HOURS_1_DAYS}
        hours1Time={HOURS_1_TIME}
        hours2Days={HOURS_2_DAYS}
        hours2Time={HOURS_2_TIME}
        hours3Days={HOURS_3_DAYS}
        hours3Time={HOURS_3_TIME}
        theme={currentTheme}
      />

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className={`inline-block ${currentTheme.BADGE_BG_COLOR} ${currentTheme.BADGE_TEXT_COLOR} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              Frequently Asked Questions
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Common Questions</h2>
          </div>
          <FAQ items={faqItems} />
        </div>
      </section>

      <Contact
        contactTitle={CONTACT_TITLE}
        contactDescription={CONTACT_DESCRIPTION}
        formField2Label={FORM_FIELD_2_LABEL}
        formField2Type={FORM_FIELD_2_TYPE}
        formField2Placeholder={FORM_FIELD_2_PLACEHOLDER}
        formField3Label={FORM_FIELD_3_LABEL}
        formField3Placeholder={FORM_FIELD_3_PLACEHOLDER}
        formSubmitText={FORM_SUBMIT_TEXT}
        projectNameSlug={PROJECT_NAME_SLUG}
        contactInfo={contactInfo}
        theme={currentTheme}
      />

      <Footer
        projectName={PROJECT_NAME}
        footerDescription={FOOTER_DESCRIPTION}
        footerContactLink={FOOTER_CONTACT_LINK}
        navServicesLabel={NAV_SERVICES_LABEL}
        projectNameSlug={PROJECT_NAME_SLUG}
      />
    </div>
  );
}
