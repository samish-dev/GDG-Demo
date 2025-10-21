'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { Star, Verified, Quote } from 'lucide-react';
import { SocialProofProps, Testimonial } from '@/types/landing-page';

export function SocialProof({ testimonials, mediaEndorsements }: SocialProofProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300 fill-gray-300'
        }`}
      />
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleTestimonialClick = (testimonial: Testimonial) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'Social Proof',
        event_label: `Testimonial by ${testimonial.customerName}`,
        event_location: 'testimonials-section'
      });
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what real customers have to say about 
            their experience with our revolutionary toothbrush.
          </p>
        </div>
        
        {/* Customer Testimonials */}
        <div className="mb-16">
          <Carousel className="w-full max-w-6xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card
                    className="h-full cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    onClick={() => handleTestimonialClick(testimonial)}
                  >
                    <CardContent className="p-6">
                      {/* Quote Icon */}
                      <div className="mb-4">
                        <Quote className="w-8 h-8 text-primary/20" />
                      </div>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-4">
                        {renderStars(testimonial.rating)}
                        <span className="ml-2 text-sm font-medium text-muted-foreground">
                          {testimonial.rating}.0
                        </span>
                      </div>
                      
                      {/* Review Text */}
                      <blockquote className="text-muted-foreground leading-relaxed mb-6 line-clamp-4">
                        "{testimonial.review}"
                      </blockquote>
                      
                      {/* Customer Info */}
                      <div className="flex items-center gap-3">
                        {testimonial.customerPhoto ? (
                          <div className="relative">
                            <Image
                              src={testimonial.customerPhoto}
                              alt={`${testimonial.customerName}'s photo`}
                              width={48}
                              height={48}
                              className="rounded-full object-cover"
                            />
                            {testimonial.isVerified && (
                              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                                <Verified className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                            <span className="font-semibold text-primary">
                              {testimonial.customerName.charAt(0)}
                            </span>
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-foreground truncate">
                              {testimonial.customerName}
                            </p>
                            {testimonial.isVerified && (
                              <Badge variant="secondary" className="text-xs">
                                <Verified className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(testimonial.date)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        
        {/* Media Endorsements */}
        {mediaEndorsements && mediaEndorsements.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">
              Featured In
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mediaEndorsements.map((endorsement, index) => (
                <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow">
                  <CardContent>
                    <div className="mb-4">
                      <Image
                        src={endorsement.logo}
                        alt={endorsement.source}
                        width={120}
                        height={40}
                        className="mx-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    
                    <blockquote className="text-sm text-muted-foreground italic mb-3">
                      "{endorsement.quote}"
                    </blockquote>
                    
                    <cite className="text-xs font-medium text-foreground not-italic">
                      — {endorsement.source}
                    </cite>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {/* Overall Stats */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">4.9</div>
              <div className="flex justify-center mb-2">
                {renderStars(5)}
              </div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {testimonials.length.toLocaleString()}+
              </div>
              <div className="text-sm text-muted-foreground">Customer Reviews</div>
            </div>
            
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Recommend to Friends</div>
            </div>
            
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30 Days</div>
              <div className="text-sm text-muted-foreground">Money-Back Guarantee</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}