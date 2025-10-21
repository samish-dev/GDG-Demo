'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Sparkles, 
  Heart, 
  Clock, 
  Smile,
  ArrowRight 
} from 'lucide-react';
import { ProductBenefitsProps, BenefitItem } from '@/types/landing-page';

// Icon mapping for benefit items
const iconMap = {
  shield: Shield,
  sparkles: Sparkles,
  heart: Heart,
  clock: Clock,
  smile: Smile,
} as const;

export function ProductBenefits({ benefits, sectionTitle }: ProductBenefitsProps) {
  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName as keyof typeof iconMap] || Sparkles;
    return Icon;
  };

  const handleBenefitClick = (benefit: BenefitItem) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'Benefits',
        event_label: benefit.title,
        event_location: 'benefits-section'
      });
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {sectionTitle}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = getIcon(benefit.icon);
            
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {benefit.description}
                  </p>
                  
                  {benefit.ctaLink && (
                    <Button
                      variant="ghost"
                      className="group/btn text-primary hover:text-primary-foreground hover:bg-primary p-0 h-auto font-semibold"
                      onClick={() => {
                        handleBenefitClick(benefit);
                        if (benefit.ctaLink?.startsWith('#')) {
                          document.querySelector(benefit.ctaLink)?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          window.location.href = benefit.ctaLink || '';
                        }
                      }}
                    >
                      Learn more
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99%</div>
            <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</div>
            <div className="text-sm text-muted-foreground">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30 Days</div>
            <div className="text-sm text-muted-foreground">Money Back Guarantee</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}