import { LandingPageData } from '@/types/landing-page';

export const landingPageData: LandingPageData = {
  hero: {
    headline: "Revolutionary Smart Toothbrush",
    subheadline: "Transform your daily routine with our AI-powered toothbrush that delivers professional-grade cleaning at home. Experience the future of oral care with smart technology that adapts to your unique needs.",
    ctaText: "Get Yours Today - $89",
    ctaUrl: "#pricing",
    heroImage: {
      src: "/api/placeholder/600/600", // Placeholder for product image
      alt: "Smart toothbrush with charging base",
      width: 600,
      height: 600,
    },
    videoLoop: {
      src: "/videos/hero-demo.mp4", // Optional demo video
      poster: "/api/placeholder/600/400",
    },
  },

  benefits: {
    sectionTitle: "Why Choose SmileTech Pro",
    benefits: [
      {
        icon: "sparkles",
        title: "Sonic Technology",
        description: "Advanced sonic waves deliver 31,000 brush strokes per minute, removing up to 10x more plaque than manual brushing.",
        ctaLink: "#showcase",
      },
      {
        icon: "shield",
        title: "Smart Pressure Sensor", 
        description: "Intelligent sensors prevent over-brushing and protect your gums from damage with gentle vibration alerts.",
        ctaLink: "#showcase",
      },
      {
        icon: "clock",
        title: "2-Minute Timer",
        description: "Built-in timer with 30-second intervals ensures you brush for the dentist-recommended duration every time.",
        ctaLink: "#showcase",
      },
      {
        icon: "heart",
        title: "Improved Gum Health",
        description: "Clinical studies show 7x improvement in gum health within just 2 weeks of consistent use.",
      },
      {
        icon: "smile",
        title: "Whitening Action",
        description: "Natural whitening technology safely removes surface stains for a brighter smile in 7 days.",
      },
    ],
  },

  showcase: {
    images: [
      {
        src: "/api/placeholder/500/500",
        alt: "SmileTech Pro front view",
        caption: "Ergonomic design with premium materials",
      },
      {
        src: "/api/placeholder/500/500", 
        alt: "SmileTech Pro charging base",
        caption: "Wireless charging base with UV sanitization",
      },
      {
        src: "/api/placeholder/500/500",
        alt: "SmileTech Pro brush heads",
        caption: "Multiple brush head options for every need",
      },
      {
        src: "/api/placeholder/500/500",
        alt: "SmileTech Pro in use",
        caption: "Comfortable grip for effortless brushing",
      },
    ],
    show360View: true,
    demoVideo: {
      src: "/videos/product-demo.mp4",
      poster: "/api/placeholder/600/400",
      caption: "See the SmileTech Pro in action - 2 minute demonstration",
    },
  },

  socialProof: {
    testimonials: [
      {
        id: "1",
        customerName: "Sarah Johnson",
        customerPhoto: "/api/placeholder/100/100",
        rating: 5,
        review: "This toothbrush has completely transformed my oral hygiene routine. The smart features make brushing effortless and effective. My dentist noticed the improvement immediately!",
        isVerified: true,
        date: "2024-10-15",
      },
      {
        id: "2", 
        customerName: "Michael Chen",
        customerPhoto: "/api/placeholder/100/100",
        rating: 5,
        review: "I was skeptical about smart toothbrushes, but this one proved me wrong. The pressure sensor has helped me brush more gently, and my gums have never been healthier.",
        isVerified: true,
        date: "2024-10-10",
      },
      {
        id: "3",
        customerName: "Emma Williams",
        customerPhoto: "/api/placeholder/100/100", 
        rating: 5,
        review: "Love the sleek design and the app connectivity. Being able to track my brushing habits has motivated me to maintain better oral hygiene consistently.",
        isVerified: true,
        date: "2024-10-08",
      },
      {
        id: "4",
        customerName: "David Rodriguez",
        rating: 4,
        review: "Great product overall. The battery life is impressive and the cleaning power is definitely noticeable. Worth every penny for better dental health.",
        isVerified: true,
        date: "2024-10-05",
      },
      {
        id: "5",
        customerName: "Lisa Park",
        customerPhoto: "/api/placeholder/100/100",
        rating: 5,
        review: "My kids actually look forward to brushing their teeth now! The timer feature and gentle vibrations make it fun and effective. Highly recommend for families.",
        isVerified: true,
        date: "2024-10-02",
      },
    ],
    mediaEndorsements: [
      {
        logo: "/api/placeholder/150/60",
        quote: "The SmileTech Pro sets a new standard for electric toothbrush innovation.",
        source: "TechHealth Magazine",
      },
      {
        logo: "/api/placeholder/150/60", 
        quote: "A game-changer for at-home oral care routines.",
        source: "Dental Innovation Today",
      },
      {
        logo: "/api/placeholder/150/60",
        quote: "Revolutionary technology meets practical design.",
        source: "Consumer Health Reports",
      },
    ],
  },

  pricing: {
    sectionTitle: "Choose Your Perfect Package",
    tiers: [
      {
        id: "starter",
        name: "Starter Kit", 
        price: 89,
        originalPrice: 129,
        features: [
          "SmileTech Pro Toothbrush",
          "Wireless Charging Base", 
          "2 Brush Heads Included",
          "Travel Case",
          "2-Year Warranty",
          "Free Shipping",
        ],
        ctaText: "Order Now",
        ctaUrl: "/checkout?plan=starter",
      },
      {
        id: "family",
        name: "Family Pack",
        price: 159,
        originalPrice: 229,
        features: [
          "2x SmileTech Pro Toothbrushes",
          "Dual Charging Base",
          "6 Brush Heads Included",
          "Premium Travel Cases", 
          "Mobile App Access",
          "3-Year Warranty",
          "Free Shipping",
          "Priority Support",
        ],
        ctaText: "Best Value - Order Now",
        ctaUrl: "/checkout?plan=family",
        isPopular: true,
        urgencyBadge: "Limited Time",
      },
      {
        id: "premium",
        name: "Premium Experience",
        price: 249,
        originalPrice: 349,
        features: [
          "SmileTech Pro Max Toothbrush",
          "UV Sanitizing Charging Base",
          "8 Specialized Brush Heads",
          "Luxury Travel Kit",
          "Advanced Mobile App",
          "Personal Dental Coaching",
          "Lifetime Warranty",
          "White Glove Delivery",
          "24/7 Premium Support",
        ],
        ctaText: "Experience Premium",
        ctaUrl: "/checkout?plan=premium",
      },
    ],
  },

  emailCapture: {
    headline: "Join 15,000+ Happy Customers",
    subheadline: "Get exclusive access to oral health tips, product updates, and member-only discounts up to 30% off.",
    placeholder: "Enter your email address",
    ctaText: "Join the Community",
    requireGdprConsent: true,
    onSubmit: async (email: string, consent?: boolean) => {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'test@error.com') {
        throw new Error('This email is already subscribed');
      }
      
      console.log('Email captured:', { email, consent });
      return Promise.resolve();
    },
  },

  brandStory: {
    title: "Our Story",
    narrative: "Founded in 2019 by a team of dental professionals and technology innovators, SmileTech was born from a simple belief: everyone deserves access to professional-grade oral care. After witnessing countless patients struggle with traditional brushing methods, our founders set out to create technology that would make dental hygiene effortless, effective, and enjoyable.",
    founderStory: "Dr. Maria Rodriguez, our founder and Chief Dental Officer, spent over a decade treating patients who suffered from preventable dental issues. She realized that the gap between professional cleaning and at-home care was too wide. Partnering with AI engineer James Kim and sustainable design expert Sarah Chen, she created the SmileTech Pro - a toothbrush that brings professional-grade cleaning to your bathroom sink.",
    values: [
      "Innovation", 
      "Health",
      "Sustainability",
      "Quality",
      "Community",
      "Purpose"
    ],
    sustainabilityMessage: "We're committed to protecting the planet while improving oral health. Our toothbrushes are made with recycled materials, our packaging is 100% biodegradable, and we plant a tree for every toothbrush sold. Additionally, our brush heads are designed to last 3x longer than traditional replacements, reducing waste without compromising performance.",
    lifestyleImage: {
      src: "/api/placeholder/400/500",
      alt: "Happy family using SmileTech products",
    },
  },

  footer: {
    companyName: "SmileTech",
    links: {
      about: "/about",
      contact: "/contact", 
      faqs: "/faqs",
      privacy: "/privacy",
      terms: "/terms",
    },
    socialMedia: [
      {
        platform: "Facebook",
        url: "https://facebook.com/smiletech",
        icon: "facebook",
      },
      {
        platform: "Instagram", 
        url: "https://instagram.com/smiletech",
        icon: "instagram",
      },
      {
        platform: "Twitter",
        url: "https://twitter.com/smiletech", 
        icon: "twitter",
      },
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/company/smiletech",
        icon: "linkedin",
      },
    ],
    trustBadges: [
      {
        name: "FDA Approved",
        logo: "/api/placeholder/50/30",
      },
      {
        name: "SSL Secure", 
        logo: "/api/placeholder/50/30",
      },
      {
        name: "Money Back Guarantee",
        logo: "/api/placeholder/50/30",
      },
    ],
    newsletterSignup: true,
  },
};