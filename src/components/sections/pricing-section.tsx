'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Clock } from 'lucide-react';
import { PricingSectionProps, PricingTier } from '@/types/landing-page';

export function PricingSection({ tiers, sectionTitle }: PricingSectionProps) {
  const calculateSavings = (originalPrice: number, currentPrice: number) => {
    const savings = originalPrice - currentPrice;
    const percentage = Math.round((savings / originalPrice) * 100);
    return { savings, percentage };
  };

  const handlePurchaseClick = (tier: PricingTier) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'Pricing',
        event_label: tier.name,
        event_location: 'pricing-section'
      });
    }

    // Navigate to purchase
    if (tier.ctaUrl.startsWith('#')) {
      document.querySelector(tier.ctaUrl)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = tier.ctaUrl;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-background" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose the perfect package for your oral health journey. All plans include 
            our revolutionary toothbrush technology and comprehensive support.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>30-Day Money Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>Free Worldwide Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>24/7 Customer Support</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => {
            const isPopular = tier.isPopular;
            const savings = tier.originalPrice 
              ? calculateSavings(tier.originalPrice, tier.price)
              : null;
            
            return (
              <Card
                key={tier.id}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                  isPopular
                    ? 'border-2 border-primary shadow-xl scale-105'
                    : 'border border-border hover:border-primary/50'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute top-0 left-0 right-0">
                    <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                      <Star className="inline w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                {/* Urgency Badge */}
                {tier.urgencyBadge && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="destructive" className="animate-pulse">
                      <Clock className="w-3 h-3 mr-1" />
                      {tier.urgencyBadge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className={`text-center ${isPopular ? 'pt-12' : 'pt-6'}`}>
                  <CardTitle className="text-2xl font-bold text-foreground mb-2">
                    {tier.name}
                  </CardTitle>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-4xl md:text-5xl font-bold text-primary">
                        ${tier.price}
                      </span>
                      {tier.originalPrice && (
                        <div className="text-right">
                          <div className="text-lg text-muted-foreground line-through">
                            ${tier.originalPrice}
                          </div>
                          {savings && (
                            <Badge variant="secondary" className="text-xs">
                              Save {savings.percentage}%
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {savings && (
                      <div className="text-sm text-green-600 font-medium">
                        You save ${savings.savings}!
                      </div>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Features List */}
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA Button */}
                  <Button
                    onClick={() => handlePurchaseClick(tier)}
                    className={`w-full py-6 text-base font-semibold transition-all duration-200 ${
                      isPopular
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105'
                        : 'hover:scale-105'
                    }`}
                    variant={isPopular ? 'default' : 'outline'}
                  >
                    {isPopular && <Zap className="mr-2 w-5 h-5" />}
                    {tier.ctaText}
                  </Button>
                  
                  {/* Additional Info */}
                  <div className="text-center text-xs text-muted-foreground">
                    <p>One-time payment • No recurring fees</p>
                    <p>Ships within 2-3 business days</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Payment Security */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Secure Payment & Shipping
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center grayscale hover:grayscale-0 transition-all duration-300">
              {/* Payment Method Icons */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">VISA</span>
                </div>
                <span className="text-xs text-muted-foreground">Visa</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">MC</span>
                </div>
                <span className="text-xs text-muted-foreground">Mastercard</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">PP</span>
                </div>
                <span className="text-xs text-muted-foreground">PayPal</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">SSL</span>
                </div>
                <span className="text-xs text-muted-foreground">256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* FAQ Teaser */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Have questions? We're here to help.
          </p>
          <Button variant="ghost" className="text-primary hover:text-primary-foreground hover:bg-primary">
            View Frequently Asked Questions →
          </Button>
        </div>
      </div>
    </section>
  );
}