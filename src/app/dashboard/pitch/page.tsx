"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, Sparkles, Loader2, Copy, CheckCircle2, Download, Presentation } from "lucide-react";
import { generatePitchAction } from "@/app/actions/pitch";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

export default function PitchGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [pitch, setPitch] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    startupName: "",
    problem: "",
    solution: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!formData.startupName || !formData.problem || !formData.solution) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    setPitch(null);

    try {
      const response = await generatePitchAction(formData);
      if (response.data) {
        setPitch(response.data);
        toast.success("Pitch generated successfully!");
      } else {
        toast.error(response.error || "Failed to generate pitch.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (pitch) {
      navigator.clipboard.writeText(pitch);
      toast.success("Copied to clipboard!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Investor Pitch Generator</h1>
          <p className="text-gray-400">Craft a compelling narrative that investors can't ignore.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-card border-white/10 h-fit">
          <CardHeader>
            <CardTitle className="text-white">Pitch Parameters</CardTitle>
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
              <Label className="text-gray-300">Problem Statement</Label>
              <Input
                name="problem"
                placeholder="What pain point are you solving?"
                value={formData.problem}
                onChange={handleInputChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Your Solution</Label>
              <Input
                name="solution"
                placeholder="How does your product solve it?"
                value={formData.solution}
                onChange={handleInputChange}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <Button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white gap-2"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate High-Impact Pitch
            </Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/10 min-h-[500px] flex flex-col relative overflow-hidden">
          <div className="absolute top-4 right-4 flex gap-2 z-10">
            {pitch && (
              <>
                <Button size="icon" variant="outline" className="bg-white/5 border-white/10 text-gray-400 hover:text-white" onClick={copyToClipboard}>
                  <Copy className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="outline" className="bg-white/5 border-white/10 text-gray-400 hover:text-white">
                  <Download className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>

          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              Generated Pitch
              {pitch && <CheckCircle2 className="w-4 h-4 text-green-400" />}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto p-8 pt-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
                <p className="text-gray-400 italic">Brewing a world-class pitch...</p>
              </div>
            ) : pitch ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="prose prose-invert prose-sm max-w-none text-gray-300 space-y-4"
              >
                <ReactMarkdown>{pitch}</ReactMarkdown>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-30">
                <Presentation className="w-16 h-16 text-gray-500" />
                <p className="text-gray-500 max-w-[200px]">Enter details and click generate to see your investor pitch here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
