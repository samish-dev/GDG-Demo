'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { Play, Pause, Maximize, ZoomIn } from 'lucide-react';
import { ProductShowcaseProps } from '@/types/landing-page';

export function ProductShowcase({ images, show360View, demoVideo }: ProductShowcaseProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const handleVideoToggle = () => {
    const videoElement = document.querySelector('#showcase-video') as HTMLVideoElement;
    if (videoElement) {
      if (isVideoPlaying) {
        videoElement.pause();
      } else {
        videoElement.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const handleImageClick = (index: number) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'click', {
        event_category: 'Product Showcase',
        event_label: `Image ${index + 1}`,
        event_location: 'showcase-section'
      });
    }
    setActiveImageIndex(index);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            See It In Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore every detail of our revolutionary toothbrush through high-resolution images and interactive demos
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Main Image/Video Display */}
          <div className="space-y-6">
            <Card className="overflow-hidden shadow-xl">
              <CardContent className="p-0">
                {showVideo && demoVideo ? (
                  <div className="relative aspect-square bg-black">
                    <video
                      id="showcase-video"
                      className="w-full h-full object-cover"
                      poster={demoVideo.poster}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      controls
                    >
                      <source src={demoVideo.src} type="video/mp4" />
                    </video>
                    
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleVideoToggle}
                        className="bg-black/50 hover:bg-black/70 text-white border-0"
                      >
                        {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setShowVideo(false)}
                        className="bg-black/50 hover:bg-black/70 text-white border-0"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    {demoVideo.caption && (
                      <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-3 rounded">
                        <p className="text-sm">{demoVideo.caption}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative aspect-square group">
                    <Image
                      src={images[activeImageIndex]?.src || '/placeholder-product.jpg'}
                      alt={images[activeImageIndex]?.alt || 'Product showcase'}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Overlay Controls */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          className="bg-white/90 hover:bg-white text-black"
                        >
                          <Maximize className="w-4 h-4 mr-2" />
                          Full View
                        </Button>
                        
                        {demoVideo && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setShowVideo(true)}
                            className="bg-white/90 hover:bg-white text-black"
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Watch Demo
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    {images[activeImageIndex]?.caption && (
                      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded">
                        <p className="text-sm text-gray-800">{images[activeImageIndex].caption}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Image Navigation Thumbnails */}
            <div className="flex justify-center">
              <Carousel className="w-full max-w-md">
                <CarouselContent>
                  {images.map((image, index) => (
                    <CarouselItem key={index} className="basis-1/4">
                      <button
                        onClick={() => handleImageClick(index)}
                        className={`relative aspect-square w-full rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          activeImageIndex === index
                            ? 'border-primary scale-105'
                            : 'border-transparent hover:border-primary/50'
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 25vw, 10vw"
                        />
                      </button>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
          
          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Revolutionary Design
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our toothbrush features cutting-edge technology that combines traditional brushing 
                with modern innovation. Every detail has been carefully engineered to deliver 
                superior cleaning performance while ensuring maximum comfort.
              </p>
            </div>
            
            {/* Key Features */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Key Features:</h4>
              <ul className="space-y-3">
                {[
                  'Sonic technology with 31,000 brush strokes per minute',
                  'Smart pressure sensor prevents over-brushing',
                  '2-minute timer with 30-second intervals',
                  'Waterproof design (IPX7 rating)',
                  '3-week battery life on single charge',
                  'Multiple brushing modes for different needs'
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* 360 View Button */}
            {show360View && (
              <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-2">
                    Experience the 360° View
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Rotate and explore every angle of our toothbrush
                  </p>
                  <Button className="w-full">
                    Launch 360° Viewer
                  </Button>
                </div>
              </Card>
            )}
            
            {/* Technical Specs */}
            <Card className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Technical Specifications</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Dimensions:</span>
                  <div className="font-medium">25cm × 3cm × 3cm</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Weight:</span>
                  <div className="font-medium">132g</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Battery:</span>
                  <div className="font-medium">Lithium-ion</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Charging:</span>
                  <div className="font-medium">USB-C</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}