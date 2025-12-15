# Flowstarter Templates

A collection of premium, production-ready website templates built with modern web technologies. Each template features sophisticated Argon Dashboard styling, smooth animations, and is optimized for conversions.

## 🎯 Available Templates

### 1. Local Business Pro
**Perfect for:** Restaurants, cafes, salons, gyms, and service businesses

A premium template designed to help local businesses attract customers with a stunning, modern web presence. Features beautiful menu displays, testimonials, service showcases, and contact forms.

📂 [View Template](./local-business-pro)

### 2. Personal Brand Pro
**Perfect for:** Consultants, freelancers, coaches, and executives

Establish a strong professional online presence with this elegant personal branding template. Includes portfolio showcase, testimonials, service offerings, and professional contact forms.

📂 [View Template](./personal-brand-pro)

### 3. SaaS Product Pro
**Perfect for:** Software products, web applications, and digital services

A conversion-optimized template for SaaS businesses. Features comprehensive pricing tables, feature showcases, FAQ sections, and compelling call-to-action elements.

📂 [View Template](./saas-product-pro)

## ✨ Template Features

All templates include:

- 🎨 **Premium Argon Design** - Sophisticated gradients and modern styling
- 📱 **Fully Responsive** - Perfect on all devices
- 🚀 **TanStack Start** - Modern full-stack React framework
- ✨ **Smooth Animations** - Professional transitions and effects
- 💼 **Professional Forms** - Beautiful contact and lead capture
- 📊 **SEO Optimized** - Built for search engine visibility
- 🎯 **Conversion Focused** - Designed to turn visitors into clients
- 🔧 **Easy Customization** - Simple template variable system
- 🌍 **i18n Support** - Multi-language ready

## 🛠️ Tech Stack

- **Framework**: TanStack Start
- **React**: 19
- **Styling**: Tailwind CSS with Argon color palette
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Deployment**: Vercel ready

## 🚀 Quick Start

Each template can be used independently:

```bash
# Navigate to a template
cd local-business-pro
# or cd personal-brand-pro
# or cd saas-product-pro

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view your site.

## 📝 Customization

### Content Management

Each template uses a centralized `content.md` file containing all text content:
- Navigation labels
- Hero sections
- Feature descriptions
- Testimonials
- FAQ items
- Contact information
- Footer text

Simply edit `content.md` to customize content without touching code files.

### Template Variables

All templates support automatic variable replacement:

- `{{PROJECT_NAME}}` - Your business/product name
- `{{PROJECT_DESCRIPTION}}` - Brief description
- `{{TARGET_USERS}}` - Your target audience
- `{{BUSINESS_GOALS}}` - Your business objectives
- `{{PROJECT_NAME_SLUG}}` - URL-friendly version
- `{{YEAR}}` - Current year

### Styling

- Colors defined in `app/globals.css` using Argon's palette
- Easy gradient and color scheme modifications
- Responsive breakpoints following Argon's system

## 🎨 Design System

### Argon Color Palette
- **Primary**: Blue gradients (#5e72e4 → #825ee4)
- **Success**: Emerald tones (#2dce89)
- **Info**: Cyan accents (#11cdef)
- **Warning**: Orange highlights (#fb6340)

### Design Elements
- Premium cards with elevated shadows
- Glassmorphism effects
- Micro-interactions and hover states
- Professional typography
- Smooth scroll animations

## 📦 Deployment

Deploy to Vercel with one command:

```bash
vercel deploy
```

Or connect your Git repository for automatic deployments on push.

## 📁 Project Structure

```
flowstarter-templates/
├── local-business-pro/
│   ├── app/              # Next.js app directory
│   ├── i18n/             # Internationalization
│   ├── public/           # Static assets
│   ├── start/            # TanStack Start setup
│   ├── config.json       # Template configuration
│   ├── content.md        # Content management
│   └── README.md         # Template-specific docs
├── personal-brand-pro/
│   └── ...               # Same structure
└── saas-product-pro/
    └── ...               # Same structure
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

These templates are provided for use with [Flowstarter](https://flowstarter.ai).

## 🆘 Support

For questions and support, visit [Flowstarter](https://flowstarter.ai)

---

Built with ❤️ using [Flowstarter](https://flowstarter.ai)
