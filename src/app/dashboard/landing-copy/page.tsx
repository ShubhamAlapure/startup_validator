"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, Copy, CheckCircle2, Layout, ExternalLink, Code, Rocket } from "lucide-react";
import { generateLandingCopyAction } from "@/app/actions/landing-copy";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function LandingCopyGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [copy, setCopy] = useState<any>(null);
  const [formData, setFormData] = useState({
    startupName: "",
    usp: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!formData.startupName || !formData.usp) {
      toast.error("Please fill in the startup name and USP.");
      return;
    }

    setIsLoading(true);
    setCopy(null);

    try {
      const response = await generateLandingCopyAction(formData);
      if (response.data) {
        setCopy(response.data);
        toast.success("Landing page copy generated!");
      } else {
        toast.error(response.error || "Failed to generate copy.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">AI Landing Page Generator</h1>
          <p className="text-gray-400">Convert your idea into high-converting website copy in seconds.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="glass-card border-white/10 h-fit">
          <CardHeader>
            <CardTitle className="text-white">Website Details</CardTitle>
            <CardDescription>What is your product about?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="text-gray-300">Startup Name</Label>
              <Input
                name="startupName"
                placeholder="e.g. EcoStream"
                value={formData.startupName}
                onChange={handleInputChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Unique Selling Proposition (USP)</Label>
              <Input
                name="usp"
                placeholder="e.g. Clean energy monitoring for families"
                value={formData.usp}
                onChange={handleInputChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <Button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white gap-2 shadow-lg shadow-purple-900/20"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate Copy & Layout
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 glass-card border-white/10 rounded-3xl h-[600px]">
              <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
              <p className="text-gray-400 italic">Designing your landing page...</p>
            </div>
          ) : copy ? (
            <Tabs defaultValue="preview" className="w-full">
              <div className="flex items-center justify-between mb-4">
                <TabsList className="bg-white/5 border border-white/10">
                  <TabsTrigger value="preview" className="data-[state=active]:bg-purple-600">Visual Preview</TabsTrigger>
                  <TabsTrigger value="copy" className="data-[state=active]:bg-purple-600">Raw Copy</TabsTrigger>
                </TabsList>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="bg-white/5 border-white/10 text-white text-xs h-9" onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(copy, null, 2));
                    toast.success("JSON copied!");
                  }}>
                    <Copy className="w-3.5 h-3.5 mr-2" />
                    Copy JSON
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white/5 border-white/10 text-white text-xs h-9">
                    <Code className="w-3.5 h-3.5 mr-2" />
                    Export HTML
                  </Button>
                </div>
              </div>

              <TabsContent value="preview" className="mt-0">
                <div className="glass-card border-white/10 rounded-3xl overflow-hidden min-h-[600px] bg-[#050505]">
                  {/* Mock Browser Header */}
                  <div className="bg-white/5 p-4 border-b border-white/10 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono tracking-wider">{copy.startupName.toLowerCase()}.com</div>
                    <ExternalLink className="w-3 h-3 text-gray-600" />
                  </div>

                  {/* Visual Preview Content */}
                  <div className="p-12 space-y-16">
                    {/* Hero */}
                    <div className="text-center space-y-6">
                      <Badge className="bg-purple-600/20 text-purple-400 border-purple-500/20 uppercase tracking-widest text-[10px] py-1">New Startup</Badge>
                      <h2 className="text-4xl font-black text-white max-w-2xl mx-auto leading-tight">{copy.heroHeadline}</h2>
                      <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">{copy.heroSubheadline}</p>
                      <div className="flex justify-center gap-4">
                        <Button className="bg-purple-600 text-white rounded-full px-8 h-12">{copy.ctaText}</Button>
                        <Button variant="outline" className="border-white/10 text-white rounded-full px-8 h-12">Learn More</Button>
                      </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                      {copy.features.map((f: any, i: number) => (
                        <div key={i} className="space-y-3">
                          <div className="w-10 h-10 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400">
                             {i === 0 ? <Rocket className="w-5 h-5" /> : <Layout className="w-5 h-5" />}
                          </div>
                          <h3 className="text-xl font-bold text-white">{f.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="copy" className="mt-0">
                <Card className="glass-card border-white/10 p-8 space-y-8 overflow-auto max-h-[600px]">
                   <SectionCopy title="Hero Section" headline={copy.heroHeadline} sub={copy.heroSubheadline} cta={copy.ctaText} />
                   <div className="space-y-4">
                      <h4 className="text-xs font-bold text-purple-500 uppercase tracking-widest">Key Features</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {copy.features.map((f: any, i: number) => (
                          <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="font-bold text-white mb-1">{f.title}</div>
                            <div className="text-sm text-gray-400">{f.description}</div>
                          </div>
                        ))}
                      </div>
                   </div>
                   <SectionCopy title="Pricing" headline={copy.pricingTitle} sub={copy.pricingDesc} cta={copy.pricingCTA} />
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 glass-card border-white/10 rounded-3xl h-[600px] text-center px-12 opacity-30">
               <Layout className="w-16 h-16 text-gray-500 mb-4" />
               <h3 className="text-xl font-bold text-gray-400">No Copy Generated</h3>
               <p className="text-gray-500 max-w-[300px] mx-auto mt-2">Fill in your startup details and generate copy to see a visual preview of your landing page.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionCopy({ title, headline, sub, cta }: any) {
  return (
    <div className="space-y-4">
      <h4 className="text-xs font-bold text-purple-500 uppercase tracking-widest">{title}</h4>
      <div className="space-y-3">
        <div>
          <div className="text-[10px] text-gray-600 uppercase mb-1">Headline</div>
          <div className="text-white font-medium">{headline}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-600 uppercase mb-1">Subheadline</div>
          <div className="text-gray-400 text-sm">{sub}</div>
        </div>
        <div>
          <div className="text-[10px] text-gray-600 uppercase mb-1">CTA Button</div>
          <div className="text-purple-400 font-bold">{cta}</div>
        </div>
      </div>
    </div>
  );
}
