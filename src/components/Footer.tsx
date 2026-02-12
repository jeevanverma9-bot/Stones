import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-display text-xl font-semibold mb-4">Stonecraft Atelier</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
            Hand-carved stone sculptures and decor, shaped by nature and finished by artisan hands.
          </p>
        </div>
        <div>
          <h4 className="text-sm tracking-widest uppercase mb-4 text-primary-foreground/50">Navigate</h4>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/products", label: "Collections" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm tracking-widest uppercase mb-4 text-primary-foreground/50">Studio</h4>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            123 River Stone Lane<br />
            Ashford, Kent CT24 8EU<br />
            United Kingdom
          </p>
          <p className="text-sm text-primary-foreground/70 mt-3">
            hello@stonecraftatelier.com
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
        <p className="text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Stonecraft Atelier. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
