"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, Zap, TrendingUp, Sparkles, Globe } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1 flex items-center gap-2 backdrop-blur-sm">
              <Sparkles className="w-3 h-3" />
              <span>AI-Powered Validation Engine v2.0</span>
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 max-w-4xl"
          >
            Turn Your <span className="text-gradient">Startup Idea</span> Into a Reality
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl"
          >
            The ultimate AI validator for founders. Get instant market analysis, competitor insights, and growth strategies in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link href="/sign-up">
              <Button size="lg" className="h-14 px-10 text-lg bg-purple-600 hover:bg-purple-700 text-white border-none shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-all hover:scale-105 active:scale-95">
                Start Validating Free
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-white/10 text-white hover:bg-white/5 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm">
                Watch Demo
              </Button>
            </Link>
          </motion.div>

          {/* Floating UI Elements / Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-full max-w-5xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-blue-600/20 blur-[100px] rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative glass-card rounded-3xl p-4 md:p-8 overflow-hidden border-white/10">
              <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="ml-4 h-6 w-48 bg-white/5 rounded-full" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className="h-40 bg-white/5 rounded-2xl animate-pulse" />
                  <div className="h-4 w-3/4 bg-white/5 rounded-full" />
                  <div className="h-4 w-1/2 bg-white/5 rounded-full" />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-4">
                  <div className="h-12 w-1/3 bg-purple-500/10 rounded-xl" />
                  <div className="h-64 bg-white/5 rounded-2xl border border-white/5 p-6">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 bg-purple-600/20 rounded-xl">
                        <TrendingUp className="text-purple-400 w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Market Potential</div>
                        <div className="text-2xl font-bold text-white">88% Match</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[88%] bg-purple-600" />
                      </div>
                      <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[65%] bg-blue-600" />
                      </div>
                      <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[42%] bg-pink-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 -right-4 md:-right-10 glass p-4 rounded-2xl border-white/20 shadow-2xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <ShieldCheck className="text-green-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Risk Assessment</div>
                    <div className="text-sm font-bold text-white">Low Competition</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 -left-4 md:-left-10 glass p-4 rounded-2xl border-white/20 shadow-2xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Globe className="text-blue-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Global Reach</div>
                    <div className="text-sm font-bold text-white">High Scalability</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Why Founders Choose StartupIQ</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to validate, refine, and pitch your startup idea with the power of artificial intelligence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-purple-400" />}
              title="Instant Validation"
              description="Get a comprehensive validation report in under 30 seconds with our advanced AI engine."
            />
            <FeatureCard 
              icon={<TrendingUp className="w-6 h-6 text-blue-400" />}
              title="Market Insights"
              description="Deep dive into market trends, competitor analysis, and audience segmentation."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
              title="Risk Analysis"
              description="Identify potential pitfalls and bottlenecks before you spend a single dollar."
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-pink-400" />}
              title="Pitch Generator"
              description="Generate high-converting investor pitches and elevator pitches instantly."
            />
            <FeatureCard 
              icon={<Rocket className="w-6 h-6 text-orange-400" />}
              title="GTM Strategy"
              description="Get a step-by-step Go-To-Market strategy tailored specifically for your idea."
            />
            <FeatureCard 
              icon={<Globe className="w-6 h-6 text-cyan-400" />}
              title="Landing Page Copy"
              description="Convert visitors into customers with AI-generated landing page headlines and copy."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-8 rounded-3xl border-white/5 hover:border-purple-500/30 transition-all group"
    >
      <div className="p-3 bg-white/5 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}
