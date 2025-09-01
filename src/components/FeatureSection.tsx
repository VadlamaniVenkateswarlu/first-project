import { useEffect, useRef, useState, useCallback } from "react";

const FeatureSection = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const startAnimation = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let scrollPosition = 0;
    const scrollSpeed = 1.5; // pixels per frame
    let isPaused = false;

    const animate = () => {
      if (!isPaused && slider) {
        scrollPosition += scrollSpeed;
        
        // Reset to beginning when reaching the end
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        slider.scrollLeft = scrollPosition;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    // Pause animation on hover
    const handleMouseEnter = () => {
      isPaused = true;
    };

    const handleMouseLeave = () => {
      isPaused = false;
    };

    slider.addEventListener('mouseenter', handleMouseEnter);
    slider.addEventListener('mouseleave', handleMouseLeave);

    // Start the animation
    animationRef.current = requestAnimationFrame(animate);
    setIsInitialized(true);

    // Return cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      slider.removeEventListener('mouseenter', handleMouseEnter);
      slider.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    // Wait for DOM to be ready and images to load
    const timer = setTimeout(() => {
      const cleanup = startAnimation();
      return cleanup;
    }, 500); // Increased delay to ensure images are loaded

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [startAnimation]);

  // Replace these URLs with your actual image URLs
  const images = [
    {
      src: "https://www.google.com/chrome/static/images/dev-components/chrome-gallery-1-2x.webp", // Replace with your image URL
      alt: "Chrome feature illustration 1"
    },
    {
      src: "https://www.google.com/chrome/static/images/dev-components/chrome-gallery-2-2x.webp", // Replace with your image URL
      alt: "Chrome feature illustration 2"
    },
    {
      src: "https://www.google.com/chrome/static/images/dev-components/chrome-gallery-3-2x.webp", // Replace with your image URL
      alt: "Chrome feature illustration 3"
    },
    {
      src: "https://www.google.com/chrome/static/images/dev-components/chrome-gallery-4-2x.webp", // Replace with your image URL
      alt: "Chrome feature illustration 3"
    },
    {
      src: "https://www.google.com/chrome/static/images/dev-components/chrome-gallery-5-2x.webp", // Replace with your image URL
      alt: "Chrome feature illustration 5"
    }
  ];

  return (
    <section className="py-10 lg:py-12 bg-background overflow-hidden">
      <div className="w-full px-6">
        {/* Auto-scrolling slider container */}
        <div 
          ref={sliderRef}
          className="flex gap-8 auto-scroll-container scrollbar-hide snap-x snap-mandatory"
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {images.map((image, index) => (
            <div 
              key={index}
              className="flex-shrink-0 h-[400px] snap-start animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative group overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 h-full border-2 border-gray-200">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className={`h-full ${index === 1 || index === 3 ? 'object-contain' : 'object-cover w-full'}`}
                  loading="lazy"
                  onLoad={() => {
                    // Ensure animation starts after images are loaded
                    if (!isInitialized) {
                      setTimeout(() => {
                        if (!animationRef.current) {
                          startAnimation();
                        }
                      }, 100);
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
          
          {/* Duplicate first few items for seamless loop */}
          {images.slice(0, 2).map((image, index) => (
            <div 
              key={`duplicate-${index}`}
              className="flex-shrink-0 h-[400px] snap-start"
            >
              <div className="relative group overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 h-full border-2 border-gray-200">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className={`h-full ${index === 1 ? 'object-contain' : 'object-cover w-full'}`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;