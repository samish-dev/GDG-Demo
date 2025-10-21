'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { HeroSectionProps } from '@/types/landing-page';

export function HeroSection({ 
  headline, 
  subheadline, 
  ctaText, 
  ctaUrl, 
  heroImage, 
  videoLoop 
}: HeroSectionProps) {
  const handleCTAClick = () => {
    // Analytics tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'CTA',
        event_label: 'Hero CTA',
        event_location: 'hero'
      });
    }
    
    // Navigate to CTA URL
    if (ctaUrl.startsWith('#')) {
      document.querySelector(ctaUrl)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = ctaUrl;
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted/20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Column */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                {headline}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                {subheadline}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={handleCTAClick}
                size="lg"
                className="text-base px-8 py-6 h-auto font-semibold hover:scale-105 transition-all duration-200"
              >
                {ctaText}
              </Button>
              
              {videoLoop && (
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-8 py-6 h-auto font-semibold group"
                  onClick={() => {
                    // Handle video play
                    const videoElement = document.querySelector('#hero-video') as HTMLVideoElement;
                    if (videoElement) {
                      if (videoElement.paused) {
                        videoElement.play();
                      } else {
                        videoElement.pause();
                      }
                    }
                  }}
                >
                  <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </Button>
              )}
            </div>
            
            {/* Trust Indicators */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">
                Trusted by 10,000+ customers worldwide
              </p>
              <div className="flex items-center justify-center lg:justify-start space-x-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-2 text-sm font-medium">4.9/5 rating</span>
              </div>
            </div>
          </div>
          
          {/* Image/Video Column */}
          <div className="relative">
            {videoLoop ? (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <video
                  id="hero-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={videoLoop.poster}
                  className="w-full h-auto"
                  preload="metadata"
                >
                  <source src={videoLoop.src} type="video/mp4" />
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.width}
                    height={heroImage.height}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={heroImage.width}
                  height={heroImage.height}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
            )}
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg animate-bounce">
              <span className="text-sm font-bold">New!</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-muted-foreground"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="m19 14-7 7m0 0-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}