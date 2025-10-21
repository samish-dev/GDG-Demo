'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Leaf, 
  Users, 
  Award,
  Target,
  Lightbulb
} from 'lucide-react';
import { BrandStoryProps } from '@/types/landing-page';

// Icon mapping for values
const valueIconMap = {
  innovation: Lightbulb,
  sustainability: Leaf,
  quality: Award,
  community: Users,
  health: Heart,
  purpose: Target,
} as const;

export function BrandStory({
  title,
  narrative,
  founderStory,
  values,
  sustainabilityMessage,
  lifestyleImage
}: BrandStoryProps) {
  const getValueIcon = (value: string) => {
    const lowerValue = value.toLowerCase();
    const iconKey = Object.keys(valueIconMap).find(key => 
      lowerValue.includes(key)
    ) as keyof typeof valueIconMap;
    
    return valueIconMap[iconKey] || Heart;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8" />
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Main Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {narrative}
                </p>
              </div>
              
              {/* Key Statistics */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">2019</div>
                  <div className="text-sm text-muted-foreground">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">50K+</div>
                  <div className="text-sm text-muted-foreground">Lives Improved</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
              </div>
            </div>
            
            {/* Lifestyle Image */}
            {lifestyleImage && (
              <div className="relative">
                <Card className="overflow-hidden shadow-xl">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/5] group">
                      <Image
                        src={lifestyleImage.src}
                        alt={lifestyleImage.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                  </CardContent>
                </Card>
                
                {/* Floating Quote */}
                <div className="absolute -bottom-6 -left-6 bg-white shadow-2xl rounded-2xl p-6 max-w-xs">
                  <blockquote className="text-sm text-gray-700 italic mb-3">
                    "Every smile matters. That's why we're dedicated to making oral care 
                    accessible, effective, and enjoyable for everyone."
                  </blockquote>
                  <cite className="text-xs font-semibold text-primary not-italic">
                    — The SmileTech Team
                  </cite>
                </div>
              </div>
            )}
          </div>
          
          {/* Founder Story */}
          {founderStory && (
            <Card className="mb-16 bg-gradient-to-r from-muted/30 to-background">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-4">
                      Our Founder's Story
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {founderStory}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Company Values */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center text-foreground mb-12">
              Our Values Drive Everything We Do
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => {
                const Icon = getValueIcon(value);
                
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="mb-4 flex justify-center">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      
                      <h4 className="font-semibold text-foreground mb-2 capitalize">
                        {value}
                      </h4>
                      
                      <p className="text-sm text-muted-foreground">
                        {getValueDescription(value)}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          
          {/* Sustainability Section */}
          {sustainabilityMessage && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <Leaf className="w-10 h-10 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Eco-Friendly
                      </Badge>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Sustainable
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-4">
                      Committed to Our Planet
                    </h3>
                    
                    <p className="text-green-700 dark:text-green-200 leading-relaxed">
                      {sustainabilityMessage}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}

// Helper function to get value descriptions
function getValueDescription(value: string): string {
  const descriptions: Record<string, string> = {
    innovation: "Pioneering breakthrough technologies that revolutionize oral care experiences",
    sustainability: "Protecting our planet through eco-friendly practices and materials", 
    quality: "Never compromising on excellence in every product we create",
    community: "Building meaningful connections and supporting global oral health",
    health: "Dedicated to improving lives through better oral hygiene solutions",
    purpose: "Driven by our mission to make dental care accessible to everyone"
  };
  
  const lowerValue = value.toLowerCase();
  const matchingKey = Object.keys(descriptions).find(key => 
    lowerValue.includes(key)
  );
  
  return matchingKey ? descriptions[matchingKey] : "Guiding our commitment to excellence and positive impact";
}