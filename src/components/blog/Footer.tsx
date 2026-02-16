import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl font-bold text-display">
                Inkwell
              </span>
            </Link>
            <p className="mt-4 max-w-md text-body">
              A thoughtfully crafted blogging platform for writers and readers
              who appreciate beautiful storytelling and meaningful content.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-display">
              Explore
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-body transition-colors hover:text-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Technology"
                  className="text-body transition-colors hover:text-primary"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Design"
                  className="text-body transition-colors hover:text-primary"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Lifestyle"
                  className="text-body transition-colors hover:text-primary"
                >
                  Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-display">
              Company
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <span className="text-body cursor-pointer transition-colors hover:text-primary">
                  About
                </span>
              </li>
              <li>
                <span className="text-body cursor-pointer transition-colors hover:text-primary">
                  Careers
                </span>
              </li>
              <li>
                <span className="text-body cursor-pointer transition-colors hover:text-primary">
                  Privacy
                </span>
              </li>
              <li>
                <span className="text-body cursor-pointer transition-colors hover:text-primary">
                  Terms
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-caption">
            © 2025 Inkwell. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-sm text-caption cursor-pointer transition-colors hover:text-primary">
              Twitter
            </span>
            <span className="text-sm text-caption cursor-pointer transition-colors hover:text-primary">
              Instagram
            </span>
            <span className="text-sm text-caption cursor-pointer transition-colors hover:text-primary">
              LinkedIn
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
