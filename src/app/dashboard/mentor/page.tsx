"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Rocket, Send, Sparkles, User, Bot, Loader2, RefreshCw } from "lucide-react";
import { chatWithMentorAction } from "@/app/actions/mentor";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function MentorChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your AI Startup Mentor. How can I help you refine your business idea today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await chatWithMentorAction(input, messages);
      if (response.data) {
        setMessages(prev => [...prev, { role: "assistant", content: response.data as string }]);
      }
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-180px)] flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            AI Startup Mentor
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">Active</Badge>
          </h1>
          <p className="text-gray-400">Get instant advice on funding, strategy, and growth.</p>
        </div>
        <Button variant="outline" className="border-white/10 text-white" onClick={() => setMessages([{ role: "assistant", content: "Hello! I'm your AI Startup Mentor. How can I help you refine your business idea today?" }])}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset Chat
        </Button>
      </div>

      <Card className="flex-1 glass-card border-white/10 overflow-hidden flex flex-col relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent pointer-events-none" />
        
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <Avatar className={`w-8 h-8 border ${msg.role === "user" ? "border-purple-500/50" : "border-white/10"}`}>
                    <AvatarFallback className={msg.role === "user" ? "bg-purple-600" : "bg-zinc-800"}>
                      {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-purple-400" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`p-4 rounded-2xl ${
                    msg.role === "user" 
                      ? "bg-purple-600 text-white rounded-tr-none" 
                      : "bg-white/5 text-gray-200 border border-white/10 rounded-tl-none"
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-3 items-center text-gray-500 ml-11">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs italic">Mentor is thinking...</span>
                </div>
              </motion.div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-white/10 bg-black/20">
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about your MVP, marketing, or funding strategy..."
              className="bg-white/5 border-white/10 text-white focus:ring-purple-500/50 h-12 rounded-xl"
            />
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim()}
              className="bg-purple-600 hover:bg-purple-700 text-white h-12 w-12 p-0 rounded-xl flex items-center justify-center transition-transform active:scale-95"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <SuggestionBadge text="How do I get my first 100 users?" onClick={setInput} />
            <SuggestionBadge text="What's a good MVP for a SaaS?" onClick={setInput} />
            <SuggestionBadge text="How to approach angel investors?" onClick={setInput} />
          </div>
        </div>
      </Card>
    </div>
  );
}

function SuggestionBadge({ text, onClick }: { text: string, onClick: (t: string) => void }) {
  return (
    <button 
      onClick={() => onClick(text)}
      className="text-[10px] uppercase tracking-wider font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white px-3 py-1.5 rounded-full transition-all"
    >
      {text}
    </button>
  );
}
