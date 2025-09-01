import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react";

const ChromeHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 transition-all duration-500 ease-in-out ${
      isScrolled ? 'py-2' : 'py-4'
    }`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className={`flex items-center transition-all duration-500 ease-in-out ${
          isScrolled ? 'justify-center' : 'justify-between'
        }`}>
          {/* Chrome Logo and Brand - Hidden when scrolled */}
          {!isScrolled && (
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-8 h-8 bg-gradient-to-br from-red-500 via-yellow-500 to-green-500 rounded-full flex items-center justify-center relative flex-shrink-0">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              </div>
              <span className="text-gray-700 font-medium text-lg whitespace-nowrap">chrome</span>
            </div>
          )}
          
          {/* Desktop Navigation - Centered when scrolled */}
          <nav className={`hidden md:flex items-center space-x-6 transition-all duration-500 ease-in-out ${
            isScrolled ? 'justify-center' : 'ml-auto'
          }`}>
            {isScrolled ? (
              <>
                <Button variant="secondary" size="sm" className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full px-4">
                  Updates
                </Button>
                <span className="text-sm font-medium text-gray-700">Yours</span>
                <span className="text-sm font-medium text-gray-700">Safe</span>
                <span className="text-sm font-medium text-gray-700">Fast</span>
                <span className="text-sm font-medium text-gray-700">By Google</span>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </Button>
              </>
            ) : (
              <>
                <a href="#safety" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 whitespace-nowrap">
                  Safety
                </a>
                <a href="#google" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 whitespace-nowrap">
                  By Google
                </a>
                <a href="#extensions" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 whitespace-nowrap">
                  Extensions
                </a>
              </>
            )}
          </nav>

          {/* Mobile Menu Button - Hidden when scrolled */}
          {!isScrolled && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-4 flex-shrink-0"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          )}
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && !isScrolled && (
          <div className="md:hidden py-4 border-t animate-in slide-in-from-top-2 duration-300">
            <nav className="flex flex-col space-y-4">
              <a href="#safety" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600">
                Safety
              </a>
              <a href="#google" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600">
                By Google
              </a>
              <a href="#extensions" className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600">
                Extensions
              </a>
            </nav>
          </div>
        )}

        {/* Mobile Scrolled Navigation */}
        {isScrolled && (
          <div className="md:hidden py-2">
            <nav className="flex items-center justify-center space-x-4 overflow-x-auto">
              <Button variant="secondary" size="sm" className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full px-3 text-xs flex-shrink-0">
                Updates
              </Button>
              <span className="text-xs font-medium text-gray-700 flex-shrink-0">Yours</span>
              <span className="text-xs font-medium text-gray-700 flex-shrink-0">Safe</span>
              <span className="text-xs font-medium text-gray-700 flex-shrink-0">Fast</span>
              <span className="text-xs font-medium text-gray-700 flex-shrink-0">By Google</span>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-3 text-xs flex items-center space-x-1 flex-shrink-0">
                <Download className="h-3 w-3" />
                <span>Download</span>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default ChromeHeader;
