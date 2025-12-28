interface FooterProps {
  projectName: string;
  footerDescription: string;
  footerContactLink: string;
  navServicesLabel: string;
  projectNameSlug: string;
}

export function Footer({
  projectName,
  footerDescription,
  footerContactLink,
  navServicesLabel,
  projectNameSlug,
}: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{projectName}</h3>
            <p className="text-white/70 mb-6">
              {footerDescription}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{navServicesLabel}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{footerContactLink}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/70">
              <li>123 Main Street</li>
              <li>Downtown District</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@{projectNameSlug}.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {projectName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

