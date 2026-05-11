"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Rocket, Sparkles, Loader2, CheckCircle2, AlertTriangle, Target, Briefcase, Users, BarChart3, TrendingUp } from "lucide-react";
import { validateStartupAction } from "@/app/actions/validate";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function ValidatePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    industry: "",
    targetAudience: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      toast.error("Please fill in the startup name and description.");
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await validateStartupAction(formData);
      if (response.error) {
        toast.error(response.error);
      } else {
        setResult(response.data);
        toast.success("Validation complete!");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1">
          AI-Powered Analysis
        </Badge>
        <h1 className="text-4xl font-bold text-white">Validate Your Startup Idea</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Enter your idea details below. Our AI engine will analyze market trends, competition, and growth potential to give you a comprehensive validation report.
        </p>
      </div>

      {!result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="glass-card border-white/10 p-2 overflow-hidden">
            <CardHeader className="p-8">
              <CardTitle className="text-white">Project Details</CardTitle>
              <CardDescription>Fill out the information below to start the validation process.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-300">Startup Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="e.g. EcoStream"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10 text-white focus:ring-purple-500/50 h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry" className="text-gray-300">Industry</Label>
                    <Input
                      id="industry"
                      name="industry"
                      placeholder="e.g. SaaS, Fintech, Healthcare"
                      value={formData.industry}
                      onChange={handleInputChange}
                      className="bg-white/5 border-white/10 text-white focus:ring-purple-500/50 h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetAudience" className="text-gray-300">Target Audience</Label>
                  <Input
                    id="targetAudience"
                    name="targetAudience"
                    placeholder="e.g. Small business owners, Gen Z students"
                    value={formData.targetAudience}
                    onChange={handleInputChange}
                    className="bg-white/5 border-white/10 text-white focus:ring-purple-500/50 h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-gray-300">Idea Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your startup idea in detail. What problem are you solving? How does it work?"
                    rows={5}
                    value={formData.description}
                    onChange={handleInputChange}
                    className="bg-white/5 border-white/10 text-white focus:ring-purple-500/50 resize-none p-4"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-14 bg-purple-600 hover:bg-purple-700 text-white text-lg font-bold shadow-lg shadow-purple-900/20 transition-all active:scale-[0.98]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Validation Report
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />
            <Loader2 className="w-16 h-16 text-purple-500 animate-spin relative" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xl font-bold text-white">Crunching Market Data...</p>
            <p className="text-gray-400 animate-pulse">Groq AI is simulating competition and revenue models</p>
          </div>
          <div className="w-full max-w-md space-y-2">
             <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Processing...</span>
                <span>80%</span>
             </div>
             <Progress value={80} className="h-1 bg-white/5" />
          </div>
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            {/* Header with Score */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass-card border-white/10 p-8 md:col-span-2 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-purple-600/20 rounded-2xl">
                    <Rocket className="text-purple-400 w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">{formData.name} Validation</h2>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Our AI engine has analyzed your idea against current market conditions. Here is your comprehensive breakdown.
                </p>
              </Card>

              <Card className="glass-card border-white/10 p-8 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent" />
                <div className="text-sm text-gray-400 uppercase tracking-widest mb-2 z-10">AI Confidence Score</div>
                <div className="text-6xl font-black text-white z-10 group-hover:scale-110 transition-transform duration-500">{result.aiScore}</div>
                <div className="text-purple-400 font-medium z-10 mt-2">Potential: {result.growthPotential}</div>
              </Card>
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnalysisCard 
                icon={<Target className="text-purple-400" />}
                title="Competition Analysis" 
                content={result.competitionAnalysis} 
              />
              <AnalysisCard 
                icon={<Briefcase className="text-blue-400" />}
                title="Revenue Model" 
                content={result.revenueModel} 
              />
              <AnalysisCard 
                icon={<Users className="text-green-400" />}
                title="Target Audience Insights" 
                content={result.targetAudienceInsights} 
              />
              <AnalysisCard 
                icon={<AlertTriangle className="text-red-400" />}
                title="Market Risks" 
                content={result.marketRisk} 
              />
              <AnalysisCard 
                icon={<TrendingUp className="text-pink-400" />}
                title="Go-To-Market Strategy" 
                content={result.goToMarketStrategy} 
              />
              <AnalysisCard 
                icon={<BarChart3 className="text-cyan-400" />}
                title="Similar Startups" 
                content={result.similarStartups} 
              />
            </div>

            <div className="flex justify-center pt-8">
              <Button 
                variant="outline" 
                onClick={() => setResult(null)}
                className="border-white/10 text-white hover:bg-white/5"
              >
                Validate Another Idea
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AnalysisCard({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
  return (
    <Card className="glass-card border-white/10 hover:border-purple-500/20 transition-all p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-white/5 rounded-lg">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed">
        {content}
      </p>
    </Card>
  );
}


