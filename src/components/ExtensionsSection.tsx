import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Building2, User, Palette, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ExtensionsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Text */}
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-gray-800 leading-tight">
              Extend your experience
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              From shopping and entertainment to productivity, find extensions to improve your experience in the Chrome Web Store.
            </p>
            <Button 
              size="lg" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium group transition-all duration-300"
            >
              Explore extensions
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Section - Chrome Extensions Image with Animated Icons */}
          <div className="relative">
            {/* Chrome Extensions Image */}
            <div className="relative">
              <img 
                src="https://www.google.com/chrome/static/images/dev-components/extensions-ui-2x.png" 
                alt="Chrome Extensions UI"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              
              {/* Animated Icons that come from outside */}
              <div className={`absolute inset-0 transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}>
                
                {/* Shopping Bag Icon - Top Left */}
                <div className={`absolute -top-4 -left-4 w-16 h-16 bg-blue-400 rounded-full shadow-xl flex items-center justify-center border-2 border-blue-300 transition-all duration-1000 ease-out ${
                  isVisible 
                    ? 'translate-x-0 translate-y-0 scale-100' 
                    : '-translate-x-20 -translate-y-20 scale-75'
                }`}>
                  <ShoppingBag className="h-8 w-8 text-white" />
                </div>
                
                {/* Puzzle Piece Icon - Top Right */}
                <div className={`absolute -top-8 -right-4 w-16 h-16 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-gray-200 transition-all duration-1000 ease-out delay-200 ${
                  isVisible 
                    ? 'translate-x-0 translate-y-0 scale-100' 
                    : 'translate-x-20 -translate-y-20 scale-75'
                }`}>
                  <FileText className="h-8 w-8 text-gray-700" />
                </div>
                
                {/* Building Icon - Mid Right */}
                <div className={`absolute top-1/2 -right-8 w-16 h-16 bg-red-400 rounded-full shadow-xl flex items-center justify-center border-2 border-red-300 transition-all duration-1000 ease-out delay-400 ${
                  isVisible 
                    ? 'translate-x-0 translate-y-0 scale-100' 
                    : 'translate-x-20 translate-y-0 scale-75'
                }`}>
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                
                {/* User Icon - Bottom Left */}
                <div className={`absolute -bottom-4 -left-4 w-16 h-16 bg-orange-400 rounded-full shadow-xl flex items-center justify-center border-2 border-orange-300 transition-all duration-1000 ease-out delay-600 ${
                  isVisible 
                    ? 'translate-x-0 translate-y-0 scale-100' 
                    : '-translate-x-20 translate-y-20 scale-75'
                }`}>
                  <User className="h-8 w-8 text-white" />
                </div>
                
                {/* Pencil Icon - Bottom Right */}
                <div className={`absolute -bottom-8 -right-4 w-16 h-16 bg-green-400 rounded-full shadow-xl flex items-center justify-center border-2 border-green-300 transition-all duration-1000 ease-out delay-800 ${
                  isVisible 
                    ? 'translate-x-0 translate-y-0 scale-100' 
                    : 'translate-x-20 translate-y-20 scale-75'
                }`}>
                  <Palette className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtensionsSection;
