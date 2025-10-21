'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Shield,
  Award,
  CreditCard
} from 'lucide-react';
import { FooterProps } from '@/types/landing-page';

// Social media icon mapping
const socialIconMap = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
} as const;

export function Footer({
  companyName,
  links,
  socialMedia,
  trustBadges,
  newsletterSignup = false
}: FooterProps) {
  const getSocialIcon = (platform: string) => {
    const lowerPlatform = platform.toLowerCase() as keyof typeof socialIconMap;
    return socialIconMap[lowerPlatform] || Mail;
  };

  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'Footer Newsletter',
        event_label: 'Newsletter Signup',
        event_location: 'footer'
      });
    }
    
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
  };

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {companyName}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Revolutionizing oral care with innovative technology and sustainable practices. 
                  Join thousands of customers who have transformed their dental hygiene routine.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>1-800-SMILE-NOW</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>hello@smiletech.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {links.about && (
                  <li>
                    <Link 
                      href={links.about}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      About Us
                    </Link>
                  </li>
                )}
                {links.contact && (
                  <li>
                    <Link 
                      href={links.contact}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                )}
                {links.faqs && (
                  <li>
                    <Link 
                      href={links.faqs}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      FAQs
                    </Link>
                  </li>
                )}
                <li>
                  <Link 
                    href="/shipping"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Shipping & Returns
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/warranty"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Warranty
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-6">Legal</h4>
              <ul className="space-y-3">
                {links.privacy && (
                  <li>
                    <Link 
                      href={links.privacy}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                )}
                {links.terms && (
                  <li>
                    <Link 
                      href={links.terms}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      Terms of Service
                    </Link>
                  </li>
                )}
                <li>
                  <Link 
                    href="/cookies"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/accessibility"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Newsletter Signup */}
            {newsletterSignup && (
              <div>
                <h4 className="font-semibold text-foreground mb-6">Stay Updated</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest updates, tips, and exclusive offers delivered to your inbox.
                </p>
                
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="h-10"
                  />
                  <Button type="submit" className="w-full h-10">
                    Subscribe
                  </Button>
                </form>
                
                <p className="text-xs text-muted-foreground mt-3">
                  By subscribing, you agree to our Privacy Policy and consent to receive updates.
                </p>
              </div>
            )}
          </div>
        </div>
        
        {/* Social Media & Trust Badges */}
        <div className="border-t py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Media Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Follow Us:</span>
              <div className="flex items-center gap-3">
                {socialMedia.map((social, index) => {
                  const Icon = getSocialIcon(social.platform);
                  return (
                    <Link
                      key={index}
                      href={social.url}
                      className="w-10 h-10 bg-muted hover:bg-primary rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 group"
                      aria-label={`Follow us on ${social.platform}`}
                    >
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground" />
                    </Link>
                  );
                })}
              </div>
            </div>
            
            {/* Trust Badges */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Trusted & Secure:</span>
              <div className="flex items-center gap-3">
                {trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center w-12 h-8 bg-white rounded border border-gray-200"
                    title={badge.name}
                  >
                    {badge.logo ? (
                      <Image
                        src={badge.logo}
                        alt={badge.name}
                        width={32}
                        height={20}
                        className="object-contain"
                      />
                    ) : (
                      <Shield className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                ))}
                
                {/* Additional Security Icons */}
                <div className="flex items-center justify-center w-12 h-8 bg-white rounded border border-gray-200">
                  <CreditCard className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex items-center justify-center w-12 h-8 bg-white rounded border border-gray-200">
                  <Award className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>
              © {currentYear} {companyName}. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6">
              <span>Made with ❤️ in San Francisco</span>
              <div className="flex items-center gap-4">
                <Link 
                  href="/sitemap" 
                  className="hover:text-primary transition-colors"
                >
                  Sitemap
                </Link>
                <Link 
                  href="/status" 
                  className="hover:text-primary transition-colors"
                >
                  Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}