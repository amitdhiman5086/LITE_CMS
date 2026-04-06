interface FooterProps {
  brandName: string;
}

export default function Footer({ brandName }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold text-sm">
              {brandName.charAt(0)}
            </div>
            <span className="text-lg font-bold gradient-text">{brandName}</span>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-foreground/70 hover:text-primary transition-colors font-semibold"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-foreground/60 font-medium">
            © {currentYear} {brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
