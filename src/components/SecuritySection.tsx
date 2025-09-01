import { Card, CardContent } from "@/components/ui/card";
import { RefreshCw, ArrowRight } from "lucide-react";
import chromeLogo from "../assets/chromelogo.png";

const SecuritySection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Main Heading */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Discover the latest{" "}
            <span className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              <RefreshCw className="h-4 w-4" />
              <span>updates</span>
            </span>{" "}
            from Chrome
          </h2>
        </div>

        {/* Two Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Card - Automatic Updates */}
          <Card className="bg-blue-50 border-0 rounded-2xl p-8 relative overflow-hidden">
            <CardContent className="p-0 space-y-6">
              {/* Category Label */}
              <div className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Updates
              </div>
              
              {/* Main Title */}
              <h3 className="text-2xl font-bold text-gray-900">
                Automatic updates
              </h3>
              
              {/* Body Text */}
              <p className="text-gray-700 leading-relaxed">
                There's a new Chrome release every four weeks, making it easy to have the newest features and a faster, safer web browser.
              </p>
              
              {/* Call to Action Link */}
              <div>
                <a href="#automatic-updates" className="text-blue-600 hover:text-blue-700 underline font-medium">
                  Learn about automatic updates
                </a>
              </div>
              
                   
                   {/* Chrome Update Image */}
                   <div className="w-full ">
                     <img 
                       src="https://www.google.com/chrome/static/images/engagement-homepage/updates/updates-2x.png"
                       alt="Chrome Update" 
                       className="w-full h-44 object-contain"
                      
                     />
                   </div>
            </CardContent>
          </Card>

          {/* Right Card - New from Chrome */}
          <Card className="bg-yellow-50 border-0 rounded-2xl p-8 relative overflow-hidden">
            <CardContent className="p-0 space-y-6">
              {/* Category Label */}
              <div className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Latest
              </div>
              
              {/* Main Title */}
              <h3 className="text-2xl font-bold text-gray-900">
                New from Chrome
              </h3>
              
              {/* Body Text */}
              <p className="text-gray-700 leading-relaxed">
                Chrome regularly updates with tools and features that make it faster and easier to use.
              </p>
              
              {/* Call to Action Link */}
              <div>
                <a href="#new-features" className="text-blue-600 hover:text-blue-700 underline font-medium inline-flex items-center space-x-1">
                  <span>Learn what's new on Chrome</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
              
              {/* Graphic Element - Chrome Logo */}
              <div className="mt-8 flex justify-end">
                <img 
                  src={chromeLogo} 
                  alt="Google Chrome Logo" 
                  className="w-24 h-24 object-contain"
                  onError={(e) => {
                    console.error('Chrome logo failed to load');
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
