import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" }
  ];

  const quickLinks = [
    "About Us", "Our Programs", "Get Involved", "Volunteer", 
    "Financial Reports", "Contact", "Privacy Policy", "Terms"
  ];

  return (
    <footer 
      className="bg-foreground text-background section-padding"
      data-scroll-section
    >
      <div className="container-custom">
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
          data-scroll
          data-scroll-speed="0.3"
          data-scroll-call="footer-content"
        >
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-8 h-8 text-action" />
              <h3 className="text-2xl font-bold">Hope Foundation</h3>
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              Dedicated to creating lasting change in communities worldwide through 
              sustainable programs, education, and direct support for those in need.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="text-background/80 hover:text-action hover:bg-background/10"
                  aria-label={social.label}
                >
                  {social.icon}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.slice(0, 4).map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-background/80 hover:text-action transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-action mt-0.5 flex-shrink-0" />
                <span className="text-background/80">
                  123 Hope Street<br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-action flex-shrink-0" />
                <span className="text-background/80">+1 (555) 123-HOPE</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-action flex-shrink-0" />
                <span className="text-background/80">info@hopefoundation.org</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div 
          className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          data-scroll
          data-scroll-speed="0.2"
          data-scroll-call="footer-bottom"
        >
          <p className="text-background/60 text-center md:text-left">
            © 2024 Hope Foundation. All rights reserved. 
            <span className="hidden md:inline"> | </span>
            <span className="block md:inline mt-1 md:mt-0">
              Tax ID: 12-3456789
            </span>
          </p>
          <div className="flex gap-6">
            {quickLinks.slice(-2).map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="text-background/60 hover:text-action transition-colors text-sm"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;