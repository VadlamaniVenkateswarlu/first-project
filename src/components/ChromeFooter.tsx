import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Youtube, Music, ArrowRight, HelpCircle, ChevronDown } from "lucide-react";

const ChromeFooter = () => {
  return (
    <footer className="bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Social Media Section */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-6 mb-4">
            <span className="text-gray-700 font-medium">Follow us</span>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <Youtube className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <Music className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="border-t border-gray-300"></div>
        </div>

        {/* Main Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Chrome Family */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm">Chrome Family</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Other Platforms
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chromebooks
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chromecast
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Web Store
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Enterprise */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm">Enterprise</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Download Chrome Browser
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Browser for Enterprise
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Devices
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  ChromeOS
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Google Cloud
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Google Workspace
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm">Education</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Google Chrome Browser
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Devices
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Dev and Partners */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm">Dev and Partners</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chromium
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  ChromeOS
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Web Store
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Experiments
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">Chrome Beta</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">Chrome Dev</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">Chrome Canary</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Chrome Help
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">Update Chrome</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">Chrome Tips</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center justify-between group">
                  Google Chrome Blog
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <div className="text-2xl font-semibold text-gray-800">Google</div>
              <div className="flex space-x-4 text-sm">
                <a href="#" className="text-gray-600 hover:text-gray-800">Privacy and Terms</a>
                <a href="#" className="text-gray-600 hover:text-gray-800">About Google</a>
                <a href="#" className="text-gray-600 hover:text-gray-800">Google products</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-800 flex items-center space-x-1">
                <HelpCircle className="h-4 w-4" />
                <span>Help</span>
              </a>
              <div className="flex items-center space-x-1 text-sm text-gray-600 cursor-pointer hover:text-gray-800">
                <span>English - India</span>
                <ChevronDown className="h-3 w-3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ChromeFooter;
