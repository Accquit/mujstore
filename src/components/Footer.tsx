import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-foreground">
                  mujstore
                </span>
                <span className="text-xs text-muted-foreground">
                  Official Store of MUJ
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              The official online course store of Manipal University Jaipur. 
              Empowering students with industry-relevant skills and knowledge.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-foreground">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Dehmi Kalan, Jaipur, Rajasthan 303007</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 141 399 9100</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>admissions@jaipur.manipal.edu</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="https://jaipur.manipal.edu/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Official MUJ Website
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Student Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Manipal University Jaipur. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;