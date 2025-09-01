import { Button } from "@/components/ui/button";
import { Wrench, ArrowRight, Plus } from "lucide-react";

const GoogleFeaturesSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Title Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-5xl font-bold text-black">The browser</h1>
            <div className="bg-yellow-400 px-3 py-1 rounded flex items-center gap-1">
              <Wrench className="h-5 w-5 text-black" />
              <span className="text-black font-semibold">built</span>
            </div>
          </div>
          <h2 className="text-5xl font-bold text-black">by Google</h2>
        </div>

        {/* Google AI Section - Large Block */}
        <div className="bg-yellow-50 rounded-lg p-8 mb-8 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-8">
              <div className="text-sm text-gray-600 font-medium mb-4">GOOGLE AI</div>
              <h3 className="text-3xl font-bold text-black mb-6">
                Access AI superpowers while you browse.
              </h3>
              <p className="text-black text-lg mb-6 max-w-md">
                Google is integrating artificial intelligence to make our products more useful. 
                We use AI for features like Search, Google Translate, and more, and we're 
                innovating new technologies responsibly.
              </p>
              <Button variant="link" className="text-blue-600 p-0 h-auto font-normal text-lg">
                Explore Google AI
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            {/* Google G Logo with Arcs */}
            <div className="relative w-48 h-48 flex-shrink-0">
              {/* Dashed lines with circles */}
              <div className="absolute inset-0">
                <svg width="192" height="192" viewBox="0 0 192 192" className="absolute inset-0">
                  {/* Dashed arc around the G */}
                  <path
                    d="M 96 20 A 76 76 0 0 1 172 96"
                    fill="none"
                    stroke="#FF6B35"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <circle cx="172" cy="96" r="3" fill="#FF6B35" />
                  
                  <path
                    d="M 172 96 A 76 76 0 0 1 96 172"
                    fill="none"
                    stroke="#666"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <circle cx="96" cy="172" r="3" fill="#666" />
                  
                  <path
                    d="M 96 172 A 76 76 0 0 1 20 96"
                    fill="none"
                    stroke="#FF6B35"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <circle cx="20" cy="96" r="3" fill="#FF6B35" />
                </svg>
                
                {/* Solid colored segments */}
                <svg width="192" height="192" viewBox="0 0 192 192" className="absolute inset-0">
                  <path
                    d="M 96 20 A 76 76 0 0 1 140 40"
                    fill="none"
                    stroke="#FFA726"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 140 152 A 76 76 0 0 1 96 172"
                    fill="none"
                    stroke="#4CAF50"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 52 152 A 76 76 0 0 1 20 96"
                    fill="none"
                    stroke="#2196F3"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              {/* Google G Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 via-red-500 via-yellow-500 to-green-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  G
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Two Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Google Search Block */}
          <div className="bg-yellow-50 rounded-lg p-8 relative">
            <div className="text-sm text-gray-600 font-medium mb-4">GOOGLE SEARCH</div>
            <h3 className="text-2xl font-bold text-black mb-6">
              The search bar you love, built right in.
            </h3>
            
            {/* Browser Mockup */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
              {/* Tab */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                <span className="text-sm text-gray-600">New Tab</span>
              </div>
              
              {/* Address Bar */}
              <div className="bg-gray-100 rounded-md p-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">weather in paris</span>
                </div>
              </div>
              
              {/* Search Suggestions */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                  <div className="w-4 h-4 text-yellow-500">☀️</div>
                  <div>
                    <div className="text-sm font-medium">Weather in Paris</div>
                    <div className="text-xs text-gray-500">77°F Fri - Paris, France</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                  <div className="w-4 h-4 text-gray-400">🔍</div>
                  <span className="text-sm">Q weather in paris - Google</span>
                </div>
                <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                  <div className="w-4 h-4 text-gray-400">🔍</div>
                  <span className="text-sm">Q weather in london</span>
                </div>
              </div>
            </div>
            
            {/* Plus Button */}
            <div className="absolute bottom-4 right-4">
              <Button size="sm" className="w-8 h-8 rounded-full p-0 bg-blue-500 hover:bg-blue-600">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Google Workspace Block */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 relative">
            <div className="text-sm text-gray-600 font-medium mb-4">GOOGLE WORKSPACE</div>
            <h3 className="text-2xl font-bold text-black mb-6">
              Get things done, with or without Wi-Fi.
            </h3>
            
            {/* Workspace Icons */}
            <div className="flex gap-6 mb-8">
              {/* Gmail */}
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-2xl font-bold">M</span>
                </div>
                <span className="text-sm text-gray-600">Gmail</span>
              </div>
              
              {/* Docs */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mb-2">
                  <div className="w-8 h-10 bg-white rounded-sm flex flex-col gap-1 p-1">
                    <div className="w-full h-1 bg-blue-500 rounded"></div>
                    <div className="w-3/4 h-1 bg-blue-500 rounded"></div>
                    <div className="w-1/2 h-1 bg-blue-500 rounded"></div>
                  </div>
                </div>
                <span className="text-sm text-gray-600">Docs</span>
              </div>
              
              {/* Drive */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 via-yellow-400 to-blue-500 rounded-lg flex items-center justify-center mb-2">
                  <div className="w-8 h-8 bg-white rounded-sm transform rotate-45"></div>
                </div>
                <span className="text-sm text-gray-600">Drive</span>
              </div>
            </div>
            
            {/* Plus Button */}
            <div className="absolute bottom-4 right-4">
              <Button size="sm" className="w-8 h-8 rounded-full p-0 bg-blue-500 hover:bg-blue-600">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleFeaturesSection;
