"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Bell, Shield, CreditCard, Sparkles, Brain, Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400">Manage your account preferences and AI configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <SettingsNav icon={<User className="w-4 h-4" />} label="Profile" active />
          <SettingsNav icon={<Bell className="w-4 h-4" />} label="Notifications" />
          <SettingsNav icon={<Shield className="w-4 h-4" />} label="Security" />
          <SettingsNav icon={<CreditCard className="w-4 h-4" />} label="Billing" />
          <SettingsNav icon={<Brain className="w-4 h-4" />} label="AI Preferences" />
          <SettingsNav icon={<Code className="w-4 h-4" />} label="API Keys" />
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Profile Information</CardTitle>
              <CardDescription>Update your personal details and startup profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">First Name</Label>
                  <Input defaultValue="Shubham" className="bg-white/5 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Last Name</Label>
                  <Input defaultValue="Alapure" className="bg-white/5 border-white/10 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Email Address</Label>
                <Input defaultValue="shubham@example.com" disabled className="bg-white/5 border-white/10 text-gray-500" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Startup Role</Label>
                <Input defaultValue="Solo Founder" className="bg-white/5 border-white/10 text-white" />
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">Save Changes</Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white">AI Configuration</CardTitle>
              <CardDescription>Customize how the AI analyzes your startup ideas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-white">Deep Analysis Mode</Label>
                    <p className="text-xs text-gray-500 text-balance">Enable more comprehensive (but slower) market research.</p>
                  </div>
                  <Switch defaultChecked />
               </div>
               <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-white">Competitor Tracking</Label>
                    <p className="text-xs text-gray-500 text-balance">Automatically monitor similar startups in your industry.</p>
                  </div>
                  <Switch />
               </div>
               <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="space-y-0.5">
                    <Label className="text-white font-bold">Current Plan</Label>
                    <div className="flex items-center gap-2 mt-1">
                       <Badge className="bg-purple-600 text-white">PRO PLAN</Badge>
                       <span className="text-xs text-gray-500">$29/month</span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">Upgrade Plan</Button>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SettingsNav({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${active ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}
