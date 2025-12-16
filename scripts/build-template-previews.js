#!/usr/bin/env node

const fs = require('fs').promises;
const path = require('path');

/**
 * Business type variant configurations for local-business-pro template.
 * Each variant provides complete styling and content customization.
 */
const BUSINESS_VARIANTS = {
  restaurant: {
    // Icons (raw icon names to be interpolated)
    BUSINESS_ICON_PRIMARY: 'Store',
    BUSINESS_ICON_SECONDARY: 'Coffee',
    BUSINESS_ICON_ACCENT: 'Leaf',
    
    // Color scheme - warm oranges and roses
    HERO_GRADIENT: 'bg-gradient-to-br from-orange-500 via-rose-500 to-red-600',
    CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-amber-400 to-yellow-300',
    PRIMARY_GRADIENT: 'bg-gradient-to-r from-orange-500 to-rose-500',
    PRIMARY_GRADIENT_TL: 'from-orange-500 to-rose-500',
    GALLERY_GRADIENT: 'bg-gradient-to-br from-orange-400 to-rose-500',
    AVATAR_GRADIENT: 'bg-gradient-to-br from-orange-400 to-rose-500',
    SPARKLE_COLOR: 'text-amber-300',
    PRIMARY_TEXT_COLOR: 'text-rose-600',
    SECONDARY_TEXT_COLOR: 'text-rose-600 dark:text-rose-400',
    BADGE_BG_COLOR: 'bg-orange-100 dark:bg-orange-900/30',
    BADGE_TEXT_COLOR: 'text-orange-600 dark:text-orange-400',
    TESTIMONIAL_BADGE_BG: 'bg-rose-100 dark:bg-rose-900/30',
    TESTIMONIAL_BADGE_TEXT: 'text-rose-600 dark:text-rose-400',
    SERVICES_SECTION_BG: 'bg-gradient-to-br from-orange-50 to-rose-50 dark:from-gray-900 dark:to-gray-950',
    HOURS_BG_COLOR: 'bg-orange-50 dark:bg-orange-900/20',
    LOCATION_BG_COLOR: 'bg-rose-50 dark:bg-rose-900/20',
    FORM_FOCUS_RING: 'focus:ring-2 focus:ring-orange-500 focus:border-orange-500',
    STAT_1_COLOR: 'from-orange-400 to-orange-500',
    STAT_2_COLOR: 'from-rose-400 to-rose-500',
    STAT_3_COLOR: 'from-amber-400 to-amber-500',
    STAT_4_COLOR: 'from-red-500 to-pink-500',
    CONTACT_ICON_1_COLOR: 'from-orange-500 to-rose-500',
    CONTACT_ICON_2_COLOR: 'from-rose-500 to-pink-500',
    CONTACT_ICON_3_COLOR: 'from-amber-500 to-orange-500',
    
    // Content - Restaurant specific
    NAV_SERVICES_LABEL: 'Menu',
    HERO_CTA_TEXT: 'Book a Table',
    HERO_SECONDARY_CTA: 'View Menu',
    HERO_BADGE_TEXT: 'Serving the community since 1998',
    HERO_TITLE: 'Experience Authentic Flavors',
    HERO_VALUE_PROP: 'Delicious food crafted with love',
    STAT_YEARS: '25+',
    STAT_YEARS_LABEL: 'Years Serving',
    STAT_CUSTOMERS: '50K+',
    STAT_CUSTOMERS_LABEL: 'Happy Customers',
    STAT_AWARDS: '15+',
    STAT_1_VALUE: '100+',
    STAT_1_LABEL: 'Menu Items',
    ABOUT_TITLE: 'A Family Tradition Since 1998',
    ABOUT_DESCRIPTION_1: 'For over 25 years, we\'ve been serving our community with authentic recipes passed down through generations. Every dish tells a story of passion, quality, and love for great food.',
    ABOUT_COMMITMENT: 'using only the freshest, locally-sourced ingredients to create memorable dining experiences',
    ABOUT_FEATURES: "'Fresh, Locally-Sourced Ingredients', 'Family Recipes Since 1998', 'Award-Winning Cuisine', 'Warm, Welcoming Atmosphere'",
    ABOUT_STAT_1_ICON: 'Leaf',
    ABOUT_STAT_1_VALUE: '100%',
    ABOUT_STAT_1_LABEL: 'Fresh Ingredients',
    SERVICES_BADGE: 'Our Menu',
    SERVICES_TITLE: 'Signature Dishes',
    SERVICES_SUBTITLE: 'Crafted with love using the finest ingredients',
    SERVICE_1_ICON: 'Store',
    SERVICE_1_TITLE: 'Grilled Specialties',
    SERVICE_1_DESC: 'Perfectly seasoned and flame-grilled to perfection with our signature marinades.',
    SERVICE_1_PRICE: 'From $24',
    SERVICE_1_COLOR: 'from-orange-500 to-red-500',
    SERVICE_2_ICON: 'Leaf',
    SERVICE_2_TITLE: 'Farm Fresh Salads',
    SERVICE_2_DESC: 'Crisp, colorful salads featuring locally-sourced vegetables and house-made dressings.',
    SERVICE_2_PRICE: 'From $14',
    SERVICE_2_COLOR: 'from-green-500 to-emerald-500',
    SERVICE_3_ICON: 'Coffee',
    SERVICE_3_TITLE: 'Artisan Desserts',
    SERVICE_3_DESC: 'Handcrafted sweet treats and specialty coffees to complete your dining experience.',
    SERVICE_3_PRICE: 'From $8',
    SERVICE_3_COLOR: 'from-amber-500 to-orange-500',
    SERVICE_CTA: 'Order Now',
    SERVICES_VIEW_ALL: 'View Full Menu',
    TESTIMONIALS_BADGE: 'Customer Reviews',
    TESTIMONIALS_TITLE: 'What Our Guests Say',
    TESTIMONIAL_1_NAME: 'Maria Garcia',
    TESTIMONIAL_1_ROLE: 'Food Blogger',
    TESTIMONIAL_1_QUOTE: 'The best dining experience in town! Every dish is a masterpiece of flavor and presentation.',
    TESTIMONIAL_2_NAME: 'James Wilson',
    TESTIMONIAL_2_ROLE: 'Local Resident',
    TESTIMONIAL_2_QUOTE: 'Our family has been coming here for years. The food and service are consistently excellent.',
    TESTIMONIAL_3_NAME: 'Sarah Thompson',
    TESTIMONIAL_3_ROLE: 'Restaurant Critic',
    TESTIMONIAL_3_QUOTE: 'A hidden gem with authentic flavors and warm hospitality. Highly recommended!',
    GALLERY_TITLE: 'A Feast for the Eyes',
    GALLERY_SUBTITLE: 'Take a visual journey through our restaurant and dishes',
    CTA_TITLE: 'Host Your Special Event',
    CTA_DESCRIPTION: 'From intimate gatherings to large celebrations, we make every event memorable with exceptional food and service.',
    CTA_BUTTON_1: 'Inquire Now',
    CTA_BUTTON_2: 'Send Email',
    LOCATION_TITLE: 'Hours & Location',
    HOURS_TITLE: 'Opening Hours',
    HOURS_1_DAYS: 'Monday - Thursday',
    HOURS_1_TIME: '11:00 AM - 10:00 PM',
    HOURS_2_DAYS: 'Friday - Saturday',
    HOURS_2_TIME: '11:00 AM - 11:00 PM',
    HOURS_3_DAYS: 'Sunday',
    HOURS_3_TIME: '12:00 PM - 9:00 PM',
    CONTACT_TITLE: 'Make a Reservation',
    CONTACT_DESCRIPTION: 'Book your table today and experience our delicious cuisine and warm hospitality. We look forward to serving you!',
    FORM_FIELD_2_LABEL: 'Phone',
    FORM_FIELD_2_TYPE: 'tel',
    FORM_FIELD_2_PLACEHOLDER: '(555) 123-4567',
    FORM_FIELD_3_LABEL: 'Special Requests',
    FORM_FIELD_3_PLACEHOLDER: 'Any dietary requirements or special occasions?',
    FORM_SUBMIT_TEXT: 'Book Table',
    FOOTER_DESCRIPTION: 'Serving delicious, authentic cuisine to our community for over 25 years.',
    FOOTER_CONTACT_LINK: 'Reservations',
    FAQ_1_Q: 'Do you take reservations?',
    FAQ_1_A: 'Yes! We recommend reservations for parties of 4 or more, especially on weekends. Walk-ins are always welcome based on availability.',
    FAQ_2_Q: 'Do you accommodate dietary restrictions?',
    FAQ_2_A: 'Absolutely! We offer vegetarian, vegan, and gluten-free options. Please inform your server of any allergies or dietary needs.',
    FAQ_3_Q: 'Is there parking available?',
    FAQ_3_A: 'Yes, we have a complimentary parking lot behind the building, plus street parking is available.',
    FAQ_4_Q: 'Do you offer catering services?',
    FAQ_4_A: 'Yes, we provide full catering services for events of all sizes. Contact us for custom menus and pricing.',
  },
  retail: {
    // Icons
    BUSINESS_ICON_PRIMARY: 'ShoppingBag',
    BUSINESS_ICON_SECONDARY: 'Store',
    BUSINESS_ICON_ACCENT: 'Sparkles',
    
    // Color scheme - cool teals and blues
    HERO_GRADIENT: 'bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-600',
    CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-emerald-400 to-teal-300',
    PRIMARY_GRADIENT: 'bg-gradient-to-r from-teal-500 to-cyan-500',
    PRIMARY_GRADIENT_TL: 'from-teal-500 to-cyan-500',
    GALLERY_GRADIENT: 'bg-gradient-to-br from-teal-400 to-cyan-500',
    AVATAR_GRADIENT: 'bg-gradient-to-br from-teal-400 to-cyan-500',
    SPARKLE_COLOR: 'text-emerald-300',
    PRIMARY_TEXT_COLOR: 'text-teal-600',
    SECONDARY_TEXT_COLOR: 'text-cyan-600 dark:text-cyan-400',
    BADGE_BG_COLOR: 'bg-teal-100 dark:bg-teal-900/30',
    BADGE_TEXT_COLOR: 'text-teal-600 dark:text-teal-400',
    TESTIMONIAL_BADGE_BG: 'bg-cyan-100 dark:bg-cyan-900/30',
    TESTIMONIAL_BADGE_TEXT: 'text-cyan-600 dark:text-cyan-400',
    SERVICES_SECTION_BG: 'bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950',
    HOURS_BG_COLOR: 'bg-teal-50 dark:bg-teal-900/20',
    LOCATION_BG_COLOR: 'bg-cyan-50 dark:bg-cyan-900/20',
    FORM_FOCUS_RING: 'focus:ring-2 focus:ring-teal-500 focus:border-teal-500',
    STAT_1_COLOR: 'from-teal-400 to-teal-500',
    STAT_2_COLOR: 'from-cyan-400 to-cyan-500',
    STAT_3_COLOR: 'from-emerald-400 to-emerald-500',
    STAT_4_COLOR: 'from-blue-500 to-indigo-500',
    CONTACT_ICON_1_COLOR: 'from-teal-500 to-cyan-500',
    CONTACT_ICON_2_COLOR: 'from-cyan-500 to-blue-500',
    CONTACT_ICON_3_COLOR: 'from-emerald-500 to-teal-500',
    
    // Content - Retail specific
    NAV_SERVICES_LABEL: 'Products',
    HERO_CTA_TEXT: 'Shop Now',
    HERO_SECONDARY_CTA: 'Browse Products',
    HERO_BADGE_TEXT: 'Your local favorite since 2005',
    HERO_TITLE: 'Discover Quality Products',
    HERO_VALUE_PROP: 'Premium products handpicked',
    STAT_YEARS: '18+',
    STAT_YEARS_LABEL: 'Years in Business',
    STAT_CUSTOMERS: '30K+',
    STAT_CUSTOMERS_LABEL: 'Happy Customers',
    STAT_AWARDS: '10+',
    STAT_1_VALUE: '500+',
    STAT_1_LABEL: 'Products',
    ABOUT_TITLE: 'Your Neighborhood Shop Since 2005',
    ABOUT_DESCRIPTION_1: 'For nearly two decades, we\'ve been the go-to destination for quality products and exceptional service. We take pride in curating the best selection for our community.',
    ABOUT_COMMITMENT: 'offering only the highest quality products with personalized customer service',
    ABOUT_FEATURES: "'Carefully Curated Selection', 'Expert Staff Recommendations', 'Local & Sustainable Options', 'Price Match Guarantee'",
    ABOUT_STAT_1_ICON: 'ShoppingBag',
    ABOUT_STAT_1_VALUE: '500+',
    ABOUT_STAT_1_LABEL: 'Products Available',
    SERVICES_BADGE: 'Our Products',
    SERVICES_TITLE: 'Featured Collections',
    SERVICES_SUBTITLE: 'Quality products curated just for you',
    SERVICE_1_ICON: 'ShoppingBag',
    SERVICE_1_TITLE: 'Premium Selection',
    SERVICE_1_DESC: 'Hand-picked premium products from trusted brands and local artisans.',
    SERVICE_1_PRICE: 'Shop Collection',
    SERVICE_1_COLOR: 'from-teal-500 to-cyan-500',
    SERVICE_2_ICON: 'Sparkles',
    SERVICE_2_TITLE: 'New Arrivals',
    SERVICE_2_DESC: 'Discover the latest additions to our store, updated weekly with fresh finds.',
    SERVICE_2_PRICE: 'See What\'s New',
    SERVICE_2_COLOR: 'from-emerald-500 to-teal-500',
    SERVICE_3_ICON: 'Heart',
    SERVICE_3_TITLE: 'Gift Ideas',
    SERVICE_3_DESC: 'Perfect presents for every occasion, with complimentary gift wrapping available.',
    SERVICE_3_PRICE: 'Browse Gifts',
    SERVICE_3_COLOR: 'from-cyan-500 to-blue-500',
    SERVICE_CTA: 'View Details',
    SERVICES_VIEW_ALL: 'Shop All Products',
    TESTIMONIALS_BADGE: 'Customer Reviews',
    TESTIMONIALS_TITLE: 'What Our Shoppers Say',
    TESTIMONIAL_1_NAME: 'Emily Chen',
    TESTIMONIAL_1_ROLE: 'Regular Customer',
    TESTIMONIAL_1_QUOTE: 'Amazing selection and the staff always helps me find exactly what I need. My favorite local shop!',
    TESTIMONIAL_2_NAME: 'Michael Brown',
    TESTIMONIAL_2_ROLE: 'Local Business Owner',
    TESTIMONIAL_2_QUOTE: 'Great quality products at fair prices. They really care about their community.',
    TESTIMONIAL_3_NAME: 'Lisa Martinez',
    TESTIMONIAL_3_ROLE: 'Loyal Shopper',
    TESTIMONIAL_3_QUOTE: 'The best customer service I\'ve experienced. They remember me by name every visit!',
    GALLERY_TITLE: 'Inside Our Store',
    GALLERY_SUBTITLE: 'Take a peek at our beautifully curated space',
    CTA_TITLE: 'Visit Us Today',
    CTA_DESCRIPTION: 'Experience our welcoming store atmosphere and discover products you\'ll love. Our friendly staff is ready to help!',
    CTA_BUTTON_1: 'Get Directions',
    CTA_BUTTON_2: 'Contact Us',
    LOCATION_TITLE: 'Store Hours & Location',
    HOURS_TITLE: 'Store Hours',
    HOURS_1_DAYS: 'Monday - Friday',
    HOURS_1_TIME: '9:00 AM - 7:00 PM',
    HOURS_2_DAYS: 'Saturday',
    HOURS_2_TIME: '10:00 AM - 6:00 PM',
    HOURS_3_DAYS: 'Sunday',
    HOURS_3_TIME: '11:00 AM - 5:00 PM',
    CONTACT_TITLE: 'Get in Touch',
    CONTACT_DESCRIPTION: 'Have questions about our products or want to place a special order? We\'d love to hear from you!',
    FORM_FIELD_2_LABEL: 'Email',
    FORM_FIELD_2_TYPE: 'email',
    FORM_FIELD_2_PLACEHOLDER: 'your@email.com',
    FORM_FIELD_3_LABEL: 'How can we help?',
    FORM_FIELD_3_PLACEHOLDER: 'Tell us what you\'re looking for or any questions you have...',
    FORM_SUBMIT_TEXT: 'Send Message',
    FOOTER_DESCRIPTION: 'Your neighborhood destination for quality products and exceptional service since 2005.',
    FOOTER_CONTACT_LINK: 'Contact Us',
    FAQ_1_Q: 'Do you offer delivery?',
    FAQ_1_A: 'Yes! We offer local delivery for orders over $50. Same-day delivery is available for orders placed before 2 PM.',
    FAQ_2_Q: 'What is your return policy?',
    FAQ_2_A: 'We offer a 30-day return policy for unused items with receipt. Gift recipients can exchange for store credit.',
    FAQ_3_Q: 'Can I place a special order?',
    FAQ_3_A: 'Absolutely! We love helping customers find specific items. Contact us with your request and we\'ll do our best to source it.',
    FAQ_4_Q: 'Do you offer gift wrapping?',
    FAQ_4_A: 'Yes, complimentary gift wrapping is available for all purchases. Just let our staff know at checkout.',
  },
  services: {
    // Icons
    BUSINESS_ICON_PRIMARY: 'Briefcase',
    BUSINESS_ICON_SECONDARY: 'Wrench',
    BUSINESS_ICON_ACCENT: 'Award',
    
    // Color scheme - professional emerald/green tones
    HERO_GRADIENT: 'bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700',
    CTA_BUTTON_GRADIENT: 'bg-gradient-to-tl from-lime-400 to-emerald-300',
    PRIMARY_GRADIENT: 'bg-gradient-to-r from-emerald-600 to-green-600',
    PRIMARY_GRADIENT_TL: 'from-emerald-600 to-green-600',
    GALLERY_GRADIENT: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    AVATAR_GRADIENT: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    SPARKLE_COLOR: 'text-lime-300',
    PRIMARY_TEXT_COLOR: 'text-emerald-600',
    SECONDARY_TEXT_COLOR: 'text-teal-600 dark:text-teal-400',
    BADGE_BG_COLOR: 'bg-emerald-100 dark:bg-emerald-900/30',
    BADGE_TEXT_COLOR: 'text-emerald-600 dark:text-emerald-400',
    TESTIMONIAL_BADGE_BG: 'bg-teal-100 dark:bg-teal-900/30',
    TESTIMONIAL_BADGE_TEXT: 'text-teal-600 dark:text-teal-400',
    SERVICES_SECTION_BG: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-900 dark:to-gray-950',
    HOURS_BG_COLOR: 'bg-emerald-50 dark:bg-emerald-900/20',
    LOCATION_BG_COLOR: 'bg-teal-50 dark:bg-teal-900/20',
    FORM_FOCUS_RING: 'focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500',
    STAT_1_COLOR: 'from-emerald-500 to-emerald-600',
    STAT_2_COLOR: 'from-green-500 to-green-600',
    STAT_3_COLOR: 'from-teal-500 to-teal-600',
    STAT_4_COLOR: 'from-lime-500 to-emerald-500',
    CONTACT_ICON_1_COLOR: 'from-emerald-500 to-green-500',
    CONTACT_ICON_2_COLOR: 'from-green-500 to-teal-500',
    CONTACT_ICON_3_COLOR: 'from-teal-500 to-emerald-500',
    
    // Content - Professional Services specific
    NAV_SERVICES_LABEL: 'Services',
    HERO_CTA_TEXT: 'Get a Quote',
    HERO_SECONDARY_CTA: 'Our Services',
    HERO_BADGE_TEXT: 'Trusted professionals since 2010',
    HERO_TITLE: 'Expert Solutions You Can Trust',
    HERO_VALUE_PROP: 'Professional services delivered with excellence',
    STAT_YEARS: '14+',
    STAT_YEARS_LABEL: 'Years of Experience',
    STAT_CUSTOMERS: '5K+',
    STAT_CUSTOMERS_LABEL: 'Satisfied Clients',
    STAT_AWARDS: '25+',
    STAT_1_VALUE: '200+',
    STAT_1_LABEL: 'Projects Completed',
    ABOUT_TITLE: 'Professional Excellence Since 2010',
    ABOUT_DESCRIPTION_1: 'With over a decade of experience, we\'ve built a reputation for delivering exceptional results. Our team of certified professionals is dedicated to exceeding your expectations.',
    ABOUT_COMMITMENT: 'providing reliable, high-quality services with transparent pricing and timely delivery',
    ABOUT_FEATURES: "'Licensed & Insured Professionals', 'Satisfaction Guaranteed', 'Transparent Pricing', 'Prompt & Reliable Service'",
    ABOUT_STAT_1_ICON: 'Briefcase',
    ABOUT_STAT_1_VALUE: '200+',
    ABOUT_STAT_1_LABEL: 'Projects Completed',
    SERVICES_BADGE: 'Our Services',
    SERVICES_TITLE: 'What We Offer',
    SERVICES_SUBTITLE: 'Comprehensive solutions tailored to your needs',
    SERVICE_1_ICON: 'Briefcase',
    SERVICE_1_TITLE: 'Consultation',
    SERVICE_1_DESC: 'In-depth assessment and expert recommendations tailored to your specific needs and goals.',
    SERVICE_1_PRICE: 'From $99',
    SERVICE_1_COLOR: 'from-blue-500 to-indigo-500',
    SERVICE_2_ICON: 'Wrench',
    SERVICE_2_TITLE: 'Full Service',
    SERVICE_2_DESC: 'Complete end-to-end solutions handled by our experienced team of professionals.',
    SERVICE_2_PRICE: 'Custom Quote',
    SERVICE_2_COLOR: 'from-indigo-500 to-violet-500',
    SERVICE_3_ICON: 'Award',
    SERVICE_3_TITLE: 'Premium Support',
    SERVICE_3_DESC: 'Priority service with dedicated support and extended warranty on all work performed.',
    SERVICE_3_PRICE: 'From $149',
    SERVICE_3_COLOR: 'from-violet-500 to-purple-500',
    SERVICE_CTA: 'Learn More',
    SERVICES_VIEW_ALL: 'View All Services',
    TESTIMONIALS_BADGE: 'Client Testimonials',
    TESTIMONIALS_TITLE: 'What Our Clients Say',
    TESTIMONIAL_1_NAME: 'Robert Davis',
    TESTIMONIAL_1_ROLE: 'Business Owner',
    TESTIMONIAL_1_QUOTE: 'Exceptional service and attention to detail. They completed the project on time and within budget.',
    TESTIMONIAL_2_NAME: 'Jennifer Lee',
    TESTIMONIAL_2_ROLE: 'Property Manager',
    TESTIMONIAL_2_QUOTE: 'Professional, reliable, and always available when we need them. Highly recommended!',
    TESTIMONIAL_3_NAME: 'David Wilson',
    TESTIMONIAL_3_ROLE: 'Homeowner',
    TESTIMONIAL_3_QUOTE: 'The quality of work exceeded my expectations. They took the time to explain everything clearly.',
    GALLERY_TITLE: 'Our Work',
    GALLERY_SUBTITLE: 'Browse through our portfolio of completed projects',
    CTA_TITLE: 'Ready to Get Started?',
    CTA_DESCRIPTION: 'Contact us today for a free consultation and quote. Our team is ready to help with your next project.',
    CTA_BUTTON_1: 'Call Now',
    CTA_BUTTON_2: 'Request Quote',
    LOCATION_TITLE: 'Business Hours',
    HOURS_TITLE: 'Office Hours',
    HOURS_1_DAYS: 'Monday - Friday',
    HOURS_1_TIME: '8:00 AM - 6:00 PM',
    HOURS_2_DAYS: 'Saturday',
    HOURS_2_TIME: '9:00 AM - 2:00 PM',
    HOURS_3_DAYS: 'Sunday',
    HOURS_3_TIME: 'By Appointment',
    CONTACT_TITLE: 'Request a Quote',
    CONTACT_DESCRIPTION: 'Tell us about your project and we\'ll provide a detailed estimate. Free consultations for new clients!',
    FORM_FIELD_2_LABEL: 'Email',
    FORM_FIELD_2_TYPE: 'email',
    FORM_FIELD_2_PLACEHOLDER: 'your@email.com',
    FORM_FIELD_3_LABEL: 'Project Details',
    FORM_FIELD_3_PLACEHOLDER: 'Describe your project or service needs...',
    FORM_SUBMIT_TEXT: 'Request Quote',
    FOOTER_DESCRIPTION: 'Delivering professional excellence and reliable service to our community since 2010.',
    FOOTER_CONTACT_LINK: 'Get a Quote',
    FAQ_1_Q: 'Do you offer free estimates?',
    FAQ_1_A: 'Yes! We provide free consultations and detailed estimates for all projects. No obligation required.',
    FAQ_2_Q: 'Are you licensed and insured?',
    FAQ_2_A: 'Absolutely. All our professionals are fully licensed, bonded, and insured for your peace of mind.',
    FAQ_3_Q: 'What areas do you serve?',
    FAQ_3_A: 'We serve the greater metropolitan area and surrounding communities within a 30-mile radius.',
    FAQ_4_Q: 'Do you offer warranties?',
    FAQ_4_A: 'Yes, all our work comes with a satisfaction guarantee and warranty. Ask about our extended warranty options.',
  },
};

/**
 * Detect business type from project details.
 * Uses keywords in project description and target users to determine variant.
 */
function detectBusinessType(projectDetails) {
  const text = `${projectDetails.PROJECT_DESCRIPTION || ''} ${projectDetails.TARGET_USERS || ''} ${projectDetails.BUSINESS_GOALS || ''}`.toLowerCase();
  
  // Restaurant/Food keywords
  if (text.match(/restaurant|food|dining|eat|cuisine|chef|kitchen|menu|meal|dish|cafe|bistro|grill|pizza|sushi|bakery/)) {
    return 'restaurant';
  }
  
  // Retail/Shop keywords
  if (text.match(/shop|store|retail|product|buy|sell|merchandise|boutique|gift|fashion|clothing|jewelry|furniture/)) {
    return 'retail';
  }
  
  // Services keywords (default for professional services)
  if (text.match(/service|consult|repair|install|clean|maintain|legal|medical|dental|salon|spa|fitness|plumb|electric|hvac|landscap|account|lawyer/)) {
    return 'services';
  }
  
  // Default to services for generic local business
  return 'services';
}

/**
 * Default sample data for template previews.
 * This can be overridden by passing projectDetails when generating previews.
 * 
 * @param {string} templateName - Display name of the template
 * @param {Object} projectDetails - Optional project details to override defaults
 * @returns {Object} Sample data object with template variables
 */
const getSampleData = (templateName, projectDetails = {}) => {
  const defaultData = {
    // Core project info
    PROJECT_NAME: templateName,
    PROJECT_DESCRIPTION: `A modern ${templateName.toLowerCase()} website built with TanStack Start`,
    TARGET_USERS: 'entrepreneurs and small business owners',
    BUSINESS_GOALS: 'growing your online presence and converting visitors into customers',
    PROJECT_NAME_SLUG: templateName.toLowerCase().replace(/\s+/g, '-'),
    
    // Navigation
    NAVIGATION_ABOUT: 'About',
    NAVIGATION_SERVICES: 'Services',
    NAVIGATION_PRICING: 'Pricing',
    NAVIGATION_CONTACT: 'Contact',
    NAVIGATION_GET_STARTED: 'Get Started',
    
    // Hero section
    HERO_TITLE: 'Transform Your Vision Into Reality',
    HERO_SUBTITLE: 'Expert solutions tailored for you',
    HERO_CTA: 'Get Started Today',
    HERO_LEARN_MORE: 'Learn More',
    HERO_BADGE: 'Trusted by 500+ businesses',
    HERO_CLIENTS_LABEL: 'Happy Clients',
    HERO_EXPERIENCE_LABEL: 'Years Experience',
    HERO_CUSTOMERS_LABEL: 'Happy Customers',
    HERO_RATING_LABEL: 'Average Rating',
    HERO_YEARS_LABEL: 'Years in Business',
    
    // Stats
    STATS_CARDS_PROJECTS_LABEL: 'Projects Completed',
    STATS_CARDS_CLIENTS_LABEL: 'Happy Clients',
    STATS_CARDS_AWARDS_LABEL: 'Awards Won',
    STATS_CARDS_MENU_LABEL: 'Menu Items',
    STATS_CARDS_DAYS_LABEL: 'Days a Week',
    YEARS_EXPERIENCE: 'Years Experience',
    
    // Trust section
    TRUST_TRUSTED_BY: 'Trusted by leading companies',
    
    // About section
    ABOUT_VALUE_1_TITLE: 'Excellence',
    ABOUT_VALUE_1_DESCRIPTION: 'We deliver the highest quality service',
    ABOUT_VALUE_2_TITLE: 'Integrity',
    ABOUT_VALUE_2_DESCRIPTION: 'Honest and transparent in everything we do',
    ABOUT_VALUE_3_TITLE: 'Innovation',
    ABOUT_VALUE_3_DESCRIPTION: 'Always improving and evolving',
    ABOUT_STAT_1_VALUE: '500+',
    ABOUT_STAT_1_LABEL: 'Projects',
    ABOUT_STAT_2_VALUE: '250+',
    ABOUT_STAT_2_LABEL: 'Clients',
    ABOUT_STAT_3_VALUE: '98%',
    ABOUT_STAT_3_LABEL: 'Satisfaction',
    ABOUT_STAT_4_VALUE: '10+',
    ABOUT_STAT_4_LABEL: 'Years',
    ABOUT_HERO_TITLE: 'About Us',
    ABOUT_HERO_SUBTITLE: 'Learn more about our story',
    ABOUT_MISSION_TITLE: 'Our Mission',
    ABOUT_MISSION_DESCRIPTION: 'To provide exceptional service to our clients',
    ABOUT_VALUES_TITLE: 'Our Values',
    ABOUT_STATS_TITLE: 'Our Impact',
    ABOUT_CTA_TITLE: 'Ready to Work Together?',
    ABOUT_CTA_SUBTITLE: 'Let us help you achieve your goals',
    ABOUT_CTA_BUTTON: 'Get in Touch',
    
    // Services section
    SERVICES_HERO_TITLE: 'Our Services',
    SERVICES_HERO_SUBTITLE: 'Comprehensive solutions for your needs',
    SERVICES_ADDITIONAL_TITLE: 'Additional Services',
    SERVICES_PROCESS_TITLE: 'Our Process',
    SERVICES_CTA_TITLE: 'Ready to Get Started?',
    SERVICES_CTA_SUBTITLE: 'Contact us today for a consultation',
    SERVICES_CTA_BUTTON: 'Contact Us',
    
    // Pricing section
    PRICING_TITLE: 'Simple, Transparent Pricing',
    SAVE_ANNUAL: 'Save 20% with annual',
    BILLED_ANNUALLY: 'Billed annually',
  };
  
  // For local-business-pro template, apply business variant
  if (templateName === 'Local Business Pro' || templateName.includes('local-business')) {
    const businessType = detectBusinessType(projectDetails);
    const variantData = BUSINESS_VARIANTS[businessType] || BUSINESS_VARIANTS.services;
    Object.assign(defaultData, variantData);
  }
  
  // Merge project details with defaults, project details take precedence
  const mergedData = { ...defaultData, ...projectDetails };
  
  // Auto-generate slug if project name is provided but slug isn't
  if (projectDetails.PROJECT_NAME && !projectDetails.PROJECT_NAME_SLUG) {
    mergedData.PROJECT_NAME_SLUG = projectDetails.PROJECT_NAME.toLowerCase().replace(/\s+/g, '-');
  }
  
  return mergedData;
};

// Template name mappings
const TEMPLATE_NAMES = {
  'personal-brand-pro': 'Personal Brand Pro',
  'local-business-pro': 'Local Business Pro',
  'saas-product-pro': 'SaaS Product Pro',
};

/**
 * Process template code to create a preview component.
 * 
 * @param {string} templateCode - The raw template code
 * @param {string} templateId - The template ID (e.g., 'personal-brand-pro')
 * @param {Object} projectDetails - Optional project details to inject
 * @returns {string|null} The processed preview component code, or null if failed
 */
function processTemplateCode(templateCode, templateId, projectDetails = {}) {
  const templateName = TEMPLATE_NAMES[templateId] || templateId;
  const sampleData = getSampleData(templateName, projectDetails);

  // Replace template variables with sample data
  // Template variables are in format {{ VARIABLE_NAME }}
  // We replace them with the raw value (no extra quotes needed since they're in JSX text content)
  let processedCode = templateCode;
  Object.entries(sampleData).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
    processedCode = processedCode.replace(regex, value);
  });

  // Extract imports (everything before 'export const Route')
  const importsMatch = processedCode.match(/(import[\s\S]*?)export\s+const\s+Route/);
  let imports = importsMatch ? importsMatch[1].trim() : '';
  
  // Replace TanStack Router imports with Next.js Link for preview
  imports = imports.replace(
    /import\s*\{[^}]*\}\s*from\s*['"]@tanstack\/react-router['"];?\s*/g,
    "import Link from 'next/link';\n"
  );
  
  // Add useProjectData import
  imports += "\nimport { useProjectData } from '@/components/template-preview/TemplatePreview';\n";

  // Extract everything after the Route export (main component + helper components)
  const afterRouteMatch = processedCode.match(/export\s+const\s+Route[\s\S]*?\}\);\s*([\s\S]*)$/);
  if (!afterRouteMatch) {
    console.warn(`Could not extract content after Route export from ${templateId}`);
    return null;
  }

  let componentCode = afterRouteMatch[1].trim();
  
  // Replace Link 'to' prop with 'href' in the component code
  componentCode = componentCode.replace(/(<Link[^>]*)\bto=/g, '$1href=');

  // Replace the main component function name with Preview suffix
  const componentName =
    templateId
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('') + 'Preview';

  // Find the main component function (usually HomePage) and rename it, and inject hook usage
  // Escape single quotes in default values
  const escapedDescription = sampleData.PROJECT_DESCRIPTION.replace(/'/g, "\\'");
  const escapedTargetUsers = sampleData.TARGET_USERS.replace(/'/g, "\\'");
  
  const hookInjection = `
  const projectData = useProjectData();
  
  // Dynamic values from project data with fallbacks
  const projectName = projectData?.name || '${sampleData.PROJECT_NAME}';
  const projectDescription = projectData?.description || '${escapedDescription}';
  const targetUsers = projectData?.targetUsers || '${escapedTargetUsers}';
  const projectSlug = projectName.toLowerCase().replace(/\\s+/g, '-');
`;

  componentCode = componentCode.replace(
    /function\s+(HomePage|Home|Page)\s*\(\)\s*\{/,
    `export default function ${componentName}() {${hookInjection}`
  );
  
  // Replace hardcoded project name with dynamic variable in nav/header
  componentCode = componentCode.replace(
    new RegExp(`>\\s*${sampleData.PROJECT_NAME.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*<`, 'g'),
    '>{projectName}<'
  );
  
  // Replace hardcoded project description with dynamic variable
  componentCode = componentCode.replace(
    new RegExp(sampleData.PROJECT_DESCRIPTION.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    '{projectDescription}'
  );
  
  // Replace hardcoded target users with dynamic variable
  componentCode = componentCode.replace(
    new RegExp(sampleData.TARGET_USERS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    '{targetUsers}'
  );
  
  // Replace project slug in URLs
  componentCode = componentCode.replace(
    new RegExp(sampleData.PROJECT_NAME_SLUG.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    '{projectSlug}'
  );
  
  // Remove any existing 'export default' that might be on the renamed function
  // (in case it was already exported)
  componentCode = componentCode.replace(
    /export\s+default\s+export\s+default/g,
    'export default'
  );

  return `'use client';\n\n${imports}\n${componentCode}`;
}

/**
 * Generate a preview component file for a template.
 * 
 * @param {string} templateId - The template ID (e.g., 'personal-brand-pro')
 * @param {Object} projectDetails - Optional project details to inject
 * @returns {Promise<boolean>} Whether the preview was generated successfully
 */
async function generatePreviewComponent(templateId, projectDetails = {}) {
  try {
    const templatePath = path.join(
      process.cwd(),
      'templates',
      templateId,
      'start',
      'src',
      'routes',
      'index.tsx'
    );
    const templateCode = await fs.readFile(templatePath, 'utf-8');

    const previewCode = processTemplateCode(templateCode, templateId, projectDetails);
    if (!previewCode) {
      console.warn(`Failed to generate preview for ${templateId}`);
      return false;
    }

    const outputPath = path.join(
      process.cwd(),
      'src',
      'components',
      'template-preview',
      'previews',
      `${templateId
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('')}Preview.tsx`
    );

    await fs.writeFile(outputPath, previewCode);
    console.log(`✅ Generated preview component: ${outputPath}`);
    return true;
  } catch (error) {
    console.error(
      `❌ Error generating preview for ${templateId}:`,
      error.message
    );
    return false;
  }
}

/**
 * Generate a dynamic preview with custom project details (returns code string).
 * This is useful for generating previews on-the-fly without writing to disk.
 * 
 * @param {string} templateId - The template ID (e.g., 'personal-brand-pro')
 * @param {Object} projectDetails - Project details to inject into the template
 * @returns {Promise<string|null>} The generated preview component code, or null if failed
 * 
 * @example
 * const previewCode = await generateDynamicPreview('saas-product-pro', {
 *   PROJECT_NAME: 'My SaaS App',
 *   PROJECT_DESCRIPTION: 'A powerful SaaS solution',
 *   TARGET_USERS: 'developers and startups',
 *   BUSINESS_GOALS: 'streamlining workflows'
 * });
 */
async function generateDynamicPreview(templateId, projectDetails = {}) {
  try {
    const templatePath = path.join(
      process.cwd(),
      'templates',
      templateId,
      'start',
      'src',
      'routes',
      'index.tsx'
    );
    const templateCode = await fs.readFile(templatePath, 'utf-8');
    return processTemplateCode(templateCode, templateId, projectDetails);
  } catch (error) {
    console.error(
      `❌ Error generating dynamic preview for ${templateId}:`,
      error.message
    );
    return null;
  }
}

/**
 * Get the raw template code with variables replaced by project details.
 * Unlike generateDynamicPreview, this preserves the TanStack Router structure.
 * 
 * @param {string} templateId - The template ID
 * @param {Object} projectDetails - Project details to inject
 * @returns {Promise<string|null>} The processed template code
 */
async function getProcessedTemplate(templateId, projectDetails = {}) {
  try {
    const templatePath = path.join(
      process.cwd(),
      'templates',
      templateId,
      'start',
      'src',
      'routes',
      'index.tsx'
    );
    const templateCode = await fs.readFile(templatePath, 'utf-8');
    const templateName = TEMPLATE_NAMES[templateId] || templateId;
    const sampleData = getSampleData(templateName, projectDetails);
    
    // Replace template variables with project data
    let processedCode = templateCode;
    Object.entries(sampleData).forEach(([key, value]) => {
      const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
      processedCode = processedCode.replace(regex, value);
    });
    
    return processedCode;
  } catch (error) {
    console.error(
      `❌ Error processing template ${templateId}:`,
      error.message
    );
    return null;
  }
}

// Update the main preview components index
async function updatePreviewIndex(generatedTemplates) {
  const indexPath = path.join(
    process.cwd(),
    'src',
    'components',
    'template-preview',
    'previews',
    'index.ts'
  );

  const imports = generatedTemplates
    .map((templateId) => {
      const componentName =
        templateId
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join('') + 'Preview';
      const fileName = componentName.replace('Preview', 'Preview');
      return `export { default as ${componentName} } from './${fileName}';`;
    })
    .join('\n');

  await fs.writeFile(indexPath, imports + '\n');
  console.log(`✅ Updated preview index: ${indexPath}`);
}

// Update the TemplatePreview component to include new templates
async function updateTemplatePreviewComponent(generatedTemplates) {
  const templatePreviewPath = path.join(
    process.cwd(),
    'src',
    'components',
    'template-preview',
    'TemplatePreview.tsx'
  );

  try {
    let content = await fs.readFile(templatePreviewPath, 'utf-8');

    // Generate import statements
    const imports = generatedTemplates.map((templateId) => {
      const componentName =
        templateId
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join('') + 'Preview';
      return componentName;
    });

    // Update the AVAILABLE_TEMPLATES object
    const templateObject = generatedTemplates
      .map((templateId) => {
        const componentName =
          templateId
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join('') + 'Preview';
        return `  '${templateId}': ${componentName},`;
      })
      .join('\n');

    // Replace the AVAILABLE_TEMPLATES object
    const availableTemplatesRegex =
      /const AVAILABLE_TEMPLATES = \{[^}]*\} as const;/s;
    const newAvailableTemplates = `const AVAILABLE_TEMPLATES = {
${templateObject}
} as const;`;

    content = content.replace(availableTemplatesRegex, newAvailableTemplates);

    await fs.writeFile(templatePreviewPath, content);
    console.log(`✅ Updated TemplatePreview component with new templates`);
  } catch (error) {
    console.warn(
      `⚠️  Could not update TemplatePreview component:`,
      error.message
    );
  }
}

// Main function
async function main() {
  console.log('🔨 Building template previews...\n');

  try {
    // Ensure output directory exists
    const outputDir = path.join(
      process.cwd(),
      'src',
      'components',
      'template-preview',
      'previews'
    );
    await fs.mkdir(outputDir, { recursive: true });

    // Get all template directories
    const templatesDir = path.join(process.cwd(), 'templates');
    const templateDirs = await fs.readdir(templatesDir);

    const generatedTemplates = [];

    // Generate preview for each template
    for (const templateId of templateDirs) {
      const templatePath = path.join(templatesDir, templateId);
      const stat = await fs.stat(templatePath);

      if (stat.isDirectory()) {
        console.log(`📝 Processing template: ${templateId}`);
        const success = await generatePreviewComponent(templateId);
        if (success) {
          generatedTemplates.push(templateId);
        }
      }
    }

    if (generatedTemplates.length > 0) {
      // Update index file
      await updatePreviewIndex(generatedTemplates);

      // Update main component
      await updateTemplatePreviewComponent(generatedTemplates);

      console.log(
        `\n🎉 Successfully generated ${generatedTemplates.length} template previews!`
      );
      console.log(`Generated previews for: ${generatedTemplates.join(', ')}`);
    } else {
      console.log('\n⚠️  No templates were successfully processed.');
    }
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  main,
  processTemplateCode,
  generatePreviewComponent,
  generateDynamicPreview,
  getProcessedTemplate,
  getSampleData,
  TEMPLATE_NAMES,
};
