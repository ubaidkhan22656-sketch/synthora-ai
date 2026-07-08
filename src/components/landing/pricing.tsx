"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

export function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, <span className="gradient-text">Transparent Access</span></h2>
          <p className="text-muted-foreground text-lg">
            Our platform is currently in a free tier phase. Get full access to all AI tools powered by Google Gemini.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative glass-card p-8 md:p-12 rounded-[2.5rem] flex flex-col border-primary/50 ring-1 ring-primary/50 shadow-2xl"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 rounded-full premium-gradient text-white text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              FREE FOREVER
            </div>

            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold mb-4">Free Tier Plan</h3>
              <p className="text-muted-foreground">Perfect for everyone. No credit card required, no hidden fees.</p>
            </div>

            <div className="mb-10 text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-6xl font-bold">$0</span>
                <span className="text-muted-foreground text-xl">/month</span>
              </div>
            </div>

            <div className="space-y-5 mb-10">
              {[
                "Unlimited Access to 27+ AI Tools",
                "Powered by Google Gemini Pro",
                "Full SEO Content Suite",
                "Advanced Code Generation",
                "Community Support",
                "History & Favorites Storage"
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-lg text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Link href="/signup">
              <Button 
                variant="premium" 
                className="w-full h-14 rounded-2xl font-bold text-lg shadow-lg shadow-primary/20"
              >
                Get Started for Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
