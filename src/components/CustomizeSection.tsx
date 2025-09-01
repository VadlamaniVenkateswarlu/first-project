import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

// Import your local images
import themeOne from "../assets/themes-mobile-2x.webp";
import themeTwo from "../assets/theamtwoslider.png";
import themeThree from "../assets/theamthreee.png";

const CustomizeSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const autoSliderRef = useRef<NodeJS.Timeout | null>(null);

  const sections = [
    {
      image: themeOne,
      title: "Customise your Chrome",
      description: "Personalize your browser with themes, colors, and extensions that match your style.",
      details: "Transform your browsing experience with thousands of customizable themes, color schemes, and productivity extensions. Create a browser that reflects your personality and workflow, from minimalist designs to vibrant themes that inspire creativity."
    },
    {
      image: themeTwo,
      title: "Browse across devices",
      description: "Sync your bookmarks, history, and settings across all your devices seamlessly.",
      details: "Never lose your place again with seamless synchronization across all your devices. Your bookmarks, browsing history, and personalized settings follow you everywhere, ensuring a consistent experience whether you're on your laptop, tablet, or smartphone."
    },
    {
      image: themeThree,
      title: "Save time with autofill",
      description: "Use Chrome to save addresses, passwords and more to quickly autofill your details.",
      details: "Streamline your online activities with intelligent autofill that remembers your information securely. From passwords and addresses to payment details, Chrome helps you complete forms instantly while keeping your data protected with advanced security features."
    },
  ];

  // Auto-slider functionality
  useEffect(() => {
    const startAutoSlider = () => {
      autoSliderRef.current = setInterval(() => {
        setActiveIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % sections.length;
          setOpenDropdown(nextIndex);
          return nextIndex;
        });
      }, 4000); // Change every 4 seconds
    };

    const stopAutoSlider = () => {
      if (autoSliderRef.current) {
        clearInterval(autoSliderRef.current);
        autoSliderRef.current = null;
      }
    };

    // Start auto-slider
    startAutoSlider();

    // Stop auto-slider on user interaction
    const handleUserInteraction = () => {
      stopAutoSlider();
      // Restart after 10 seconds of no interaction
      setTimeout(startAutoSlider, 10000);
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleUserInteraction);
      container.addEventListener('click', handleUserInteraction);
    }

    return () => {
      stopAutoSlider();
      if (container) {
        container.removeEventListener('scroll', handleUserInteraction);
        container.removeEventListener('click', handleUserInteraction);
      }
    };
  }, [sections.length]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;
      
      // Calculate which section should be active
      const sectionHeight = scrollHeight / sections.length;
      const currentSection = Math.floor(scrollTop / sectionHeight);
      
      // Ensure we're in the middle of the section
      const sectionOffset = scrollTop % sectionHeight;
      const isInMiddle = sectionOffset > sectionHeight * 0.3 && sectionOffset < sectionHeight * 0.7;
      
      if (isInMiddle && currentSection !== activeIndex) {
        setActiveIndex(currentSection);
        // Auto-open the dropdown for the active section
        setOpenDropdown(currentSection);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeIndex, sections.length]);

  const scrollToSection = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const sectionHeight = container.scrollHeight / sections.length;
    container.scrollTo({
      top: index * sectionHeight,
      behavior: "smooth"
    });
    setActiveIndex(index);
    setOpenDropdown(index);
  };

  const handleDropdownToggle = (index: number) => {
    if (openDropdown === index) {
      setOpenDropdown(-1); // Close if already open
    } else {
      setOpenDropdown(index); // Open this one, close others
    }
  };

  const handleImageLoad = () => {
    console.log('Image loaded successfully');
    setImageLoaded(true);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.error('Image failed to load:', e.currentTarget.src);
    e.currentTarget.style.display = 'none';
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image Display with Fixed Height and Timeline */}
          <div className="relative">
            {/* Timeline Indicator */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-32 bg-gray-200 dark:bg-gray-700 rounded-full z-20">
              <div
                className="w-1 bg-blue-500 rounded-full transition-all duration-300"
                style={{
                  height: `${100 / sections.length}%`,
                  transform: `translateY(${activeIndex * (100 / sections.length)}%)`,
                }}
              ></div>
            </div>

            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    index === activeIndex ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"
                  }`}
                >
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-full object-cover"
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    style={{ display: 'block' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                  
                  {/* Image title overlay */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{section.title}</h3>
                    <p className="text-white/90 text-sm">{section.description}</p>
                  </div>
                </div>
              ))}
              
              {/* Fallback content if no images load */}
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🎨</div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-700 dark:text-gray-300">
                      {sections[activeIndex].title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-md">
                      {sections[activeIndex].description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right - Scrollable Text with Auto-Opening Dropdowns */}
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="h-[400px] overflow-y-auto scrollbar-hide space-y-8 pr-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {sections.map((section, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 cursor-pointer space-y-4 ${
                    index === activeIndex ? "opacity-100" : "opacity-60"
                  }`}
                  onClick={() => scrollToSection(index)}
                >
                  <Collapsible 
                    open={openDropdown === index}
                    onOpenChange={() => handleDropdownToggle(index)}
                  >
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between w-full">
                        <h2 className="text-4xl font-bold text-foreground">{section.title}</h2>
                        {openDropdown === index ? (
                          <ChevronUp className="h-6 w-6 text-blue-500 transition-transform" />
                        ) : (
                          <ChevronDown className="h-6 w-6 text-gray-400 transition-transform" />
                        )}
                      </div>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="mt-4">
                      <div className="relative">
                        <div className="w-1 h-full bg-blue-500 absolute left-0 top-0"></div>
                        <div className="pl-6 space-y-4">
                          <p className="text-lg text-muted-foreground leading-relaxed">
                            {section.description}
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              ))}
            </div>

            {/* Sign in Button */}
            <div className="mt-8">
              <Button size="lg" className="group">
                Sign in to get started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hide Scrollbar in all browsers */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default CustomizeSection;
