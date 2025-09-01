import { Button } from "@/components/ui/button";
import { Download, Check } from "lucide-react";
import chromeLogo from "../assets/chromelogo.png";

const HeroSection = () => {
  return (
    <section className="relative bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Chrome Logo */}
          <div className="flex justify-center">
            <div className="w-24 h-24 flex items-center justify-center">
              <img 
                src={chromeLogo} 
                alt="Google Chrome Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  console.error('Chrome logo failed to load');
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              The browser <br />built to be yours
            </h1>
          </div>

          {/* Download Button */}
          <div className="space-y-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full flex items-center space-x-3 mx-auto">
              <Download className="h-6 w-6" />
              <span>Download Chrome</span>
            </Button>
            
            {/* Update Link */}
            <div>
              <a href="#update" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                I want to update Chrome
              </a>
            </div>
          </div>

          {/* System Information */}
          <div className="text-gray-600 text-sm">
            For Windows 11/10 64-bit
          </div>

          {/* Usage Statistics Opt-in */}
          <div className="flex items-center justify-center space-x-3">
            <div className="flex items-center justify-center w-5 h-5 bg-blue-600 rounded border-2 border-blue-600">
              <Check className="h-3 w-3 text-white" />
            </div>
            <div className="text-sm text-gray-700">
              Help make Google Chrome better by automatically sending usage statistics and crash reports to Google.{" "}
              <a href="#learn-more" className="text-blue-600 hover:text-blue-700 underline">
                Learn more
              </a>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="text-xs text-gray-600 max-w-lg mx-auto">
            By downloading Chrome, you agree to the{" "}
            <a href="#terms" className="text-blue-600 hover:text-blue-700 underline">
              Google Terms of Service
            </a>{" "}
            and{" "}
            <a href="#chrome-terms" className="text-blue-600 hover:text-blue-700 underline">
              Chrome and ChromeOS Additional Terms of Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
