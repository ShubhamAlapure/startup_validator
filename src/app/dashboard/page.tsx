"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket, TrendingUp, ShieldCheck, Zap, ArrowUpRight, Plus, Activity, ChevronRight } from "lucide-react";
import Link from "next/link";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const data = [
  { name: "Mon", score: 65 },
  { name: "Tue", score: 78 },
  { name: "Wed", score: 72 },
  { name: "Thu", score: 85 },
  { name: "Fri", score: 82 },
  { name: "Sat", score: 90 },
  { name: "Sun", score: 88 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white mb-1"
          >
            Founder Dashboard
          </motion.h1>
          <p className="text-gray-400">Welcome back! Here's what's happening with your startup ideas.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10">
            Export Reports
          </Button>
          <Link href="/dashboard/validate">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2 shadow-lg shadow-purple-900/20">
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Projects" 
          value="12" 
          change="+3 this month" 
          icon={<Rocket className="w-5 h-5 text-purple-400" />} 
          delay={0}
        />
        <StatCard 
          title="Avg. AI Score" 
          value="74" 
          change="+12% increase" 
          icon={<Zap className="w-5 h-5 text-yellow-400" />} 
          delay={0.1}
        />
        <StatCard 
          title="Validations" 
          value="48" 
          change="+8 today" 
          icon={<ShieldCheck className="w-5 h-5 text-green-400" />} 
          delay={0.2}
        />
        <StatCard 
          title="AI Advisor Time" 
          value="12.4h" 
          change="Real-time assistance" 
          icon={<Activity className="w-5 h-5 text-blue-400" />} 
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2 glass-card border-white/10 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-white">Validation Success Trends</CardTitle>
            <CardDescription className="text-gray-400">AI confidence score over time for your top projects.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#ffffff40" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#ffffff40" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#000", border: "1px solid #ffffff10", borderRadius: "12px" }}
                  itemStyle={{ color: "#9333ea" }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#9333ea" 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Actions / Recent */}
        <Card className="glass-card border-white/10">
          <CardHeader>
            <CardTitle className="text-white text-lg">Recent Analyses</CardTitle>
            <CardDescription className="text-gray-400">Your latest startup validations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { name: "EcoStream AI", industry: "SaaS", score: 88 },
              { name: "HealthPal", industry: "MedTech", score: 62 },
              { name: "FinFlow", industry: "FinTech", score: 75 },
              { name: "EduGen", industry: "EdTech", score: 81 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10 group-hover:border-purple-500/50 transition-colors">
                    <Rocket className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">{item.name}</div>
                    <div className="text-xs text-gray-500">{item.industry}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-white">{item.score}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">AI Score</div>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 text-xs">
              View All Projects <ArrowUpRight className="w-3 h-3 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ActionCard 
          title="Optimize Pitch" 
          description="Your latest pitch has a 70% confidence score. AI suggests adding more market data."
          buttonText="Revise Pitch"
          href="/dashboard/pitch"
          delay={0.4}
        />
        <ActionCard 
          title="Landing Page Copy" 
          description="Generate a high-converting landing page for EcoStream AI based on recent analysis."
          buttonText="Generate Copy"
          href="/dashboard/landing-copy"
          delay={0.5}
        />
        <ActionCard 
          title="Talk to Mentor" 
          description="You have pending questions about monetization. Ask your AI Startup Mentor."
          buttonText="Start Chat"
          href="/dashboard/mentor"
          delay={0.6}
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon, delay }: { title: string, value: string, change: string, icon: React.ReactNode, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="glass-card border-white/10 hover:border-purple-500/30 transition-all">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-400">{title}</span>
            <div className="p-2 bg-white/5 rounded-lg border border-white/10">
              {icon}
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{value}</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {change}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ActionCard({ title, description, buttonText, href, delay }: { title: string, description: string, buttonText: string, href: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="glass-card border-white/10 p-6 h-full flex flex-col justify-between">
        <div>
          <h3 className="text-white font-bold mb-2">{title}</h3>
          <p className="text-sm text-gray-400 mb-4">{description}</p>
        </div>
        <Link href={href}>
          <Button variant="link" className="text-purple-400 p-0 hover:text-purple-300">
            {buttonText} <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </Card>
    </motion.div>
  );
}


