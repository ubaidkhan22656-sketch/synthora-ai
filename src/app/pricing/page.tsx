import { Pricing } from "@/components/landing/pricing";
import { Check, Info } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Simple <span className="gradient-text">Free Access</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          We believe in making powerful AI tools accessible to everyone. 
          Our platform is currently free to use for all creators.
        </p>
      </div>
      
      <Pricing />

      <div className="container mx-auto px-4 md:px-6 mt-24 max-w-4xl">
        <div className="glass-card rounded-3xl p-8 border border-blue-500/20 bg-blue-500/5">
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Why is it free?</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We are currently in our early access phase, allowing us to gather feedback and improve our tools. 
                By using Google Gemini's free tier API, we can provide high-quality AI generations without charging our users.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "No Credit Card Required",
                  "Unlimited Tool Access",
                  "Full Feature Set Included",
                  "Community-Driven Growth"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
