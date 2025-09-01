import { Button } from "@/components/ui/button";
import { Download, QrCode } from "lucide-react";

const DownloadSection = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Main Blue Banner */}
          <div className="bg-blue-600 rounded-2xl p-12 relative overflow-hidden">
            {/* Main Content */}
            <div className="text-center text-white mb-8">
              <h2 className="text-5xl font-bold mb-4">
                Take your browser<br />
                with you
              </h2>
              <p className="text-xl max-w-2xl mx-auto">
                Download Chrome on your mobile device or tablet and sign into your account for the same browser experience, everywhere.
              </p>
            </div>

            {/* Download Button */}
            <div className="text-center mb-8">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl"
              >
                <Download className="mr-3 h-5 w-5" />
                Download Chrome
              </Button>
            </div>

            {/* QR Code Card */}
            <div className="absolute bottom-6 right-6">
              <div className="bg-white rounded-xl p-4 shadow-lg">
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                  <QrCode className="h-12 w-12 text-gray-600" />
                </div>
                <p className="text-sm text-black text-center font-medium">
                  Get Chrome for your phone
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
