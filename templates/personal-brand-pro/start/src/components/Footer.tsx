interface FooterProps {
  navigation: {
    brand: string;
  };
  footer: {
    description: string;
    sections: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
    copyright: string;
  };
}

export function Footer({ navigation, footer }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{navigation.brand}</h3>
            <p className="text-white/70 mb-6">
              {footer.description}
            </p>
          </div>
          {footer.sections.map((section, i) => (
            <div key={i}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-white/70">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/60 text-sm">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

