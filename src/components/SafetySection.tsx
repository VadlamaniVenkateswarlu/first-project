import { Card, CardContent } from "@/components/ui/card";
import { Lock, Plus, Shield } from "lucide-react";

const SafetySection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Stay{" "}
            <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              <Lock className="h-4 w-4 mr-1" />
              safe
            </span>{" "}
            while you browse
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                     {/* Password Manager Card */}
           <Card className="bg-blue-600 text-white border-0 shadow-lg">
             <CardContent className="p-6 relative">
               <div className="mb-4">
                 <p className="text-xs text-blue-200 uppercase tracking-wide mb-2">PASSWORD MANAGER</p>
                 <h3 className="text-lg font-bold mb-4">Use strong passwords on every site.</h3>
               </div>
               
               {/* Browser Interface Mockup */}
               <div className="bg-white rounded-lg p-3 text-gray-800 text-sm">
                 <div className="mb-2">
                   <input 
                     type="text" 
                     value="elisa.beckett" 
                     className="w-full p-2 border border-gray-300 rounded text-xs"
                     readOnly
                   />
                 </div>
                 <div className="relative">
                   <input 
                     type="password" 
                     value=".......T" 
                     className="w-full p-2 border border-gray-300 rounded text-xs pr-8"
                     readOnly
                   />
                   <Lock className="h-3 w-3 text-gray-500 absolute right-2 top-2.5" />
                 </div>
                 
                 {/* Password Popup */}
                 <div className="mt-2 bg-gray-50 border border-gray-200 rounded p-2">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-xs font-medium">Use Saved Password?</span>
                     <span className="text-xs text-gray-500 cursor-pointer">×</span>
                   </div>
                   <div className="text-xs text-gray-600">O**********</div>
                 </div>
               </div>
               
               {/* Plus Icon - Bottom Right */}
               <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                 <Plus className="h-4 w-4 text-white" />
               </div>
             </CardContent>
           </Card>

                     {/* Safety Check Card */}
           <Card className="bg-gray-50 border-0 shadow-lg">
             <CardContent className="p-6 relative">
               <div className="mb-4">
                 <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">SAFETY CHECK</p>
                 <h3 className="text-lg font-bold text-gray-900 mb-4">Check your safety level in real time with just one click.</h3>
               </div>
               
               {/* Plus Icon - Bottom Right */}
               <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                 <Plus className="h-4 w-4 text-white" />
               </div>
             </CardContent>
           </Card>

                     {/* Enhanced Safe Browsing Card */}
           <Card className="bg-gray-50 border-0 shadow-lg">
             <CardContent className="p-6 relative">
               <div className="mb-4">
                 <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">ENHANCED SAFE BROWSING</p>
                 <h3 className="text-lg font-bold text-gray-900 mb-4">Browse with the confidence that you're staying safer online.</h3>
               </div>
               
               {/* Plus Icon - Bottom Right */}
               <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                 <Plus className="h-4 w-4 text-white" />
               </div>
             </CardContent>
           </Card>

                     {/* Privacy Guide Card */}
           <Card className="bg-blue-600 text-white border-0 shadow-lg">
             <CardContent className="p-6 relative">
               <div className="mb-4">
                 <p className="text-xs text-blue-200 uppercase tracking-wide mb-2">PRIVACY GUIDE</p>
                 <h3 className="text-lg font-bold mb-4">Keep your privacy under your control with easy-to-use settings.</h3>
               </div>
               
               {/* Google Shield Icon */}
               <div className="flex justify-center">
                 <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center">
                   <div className="w-12 h-12 bg-blue-300 rounded-full flex items-center justify-center">
                     <span className="text-white font-bold text-xl">G</span>
                   </div>
                 </div>
               </div>
               
               {/* Plus Icon - Bottom Right */}
               <div className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                 <Plus className="h-4 w-4 text-white" />
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
