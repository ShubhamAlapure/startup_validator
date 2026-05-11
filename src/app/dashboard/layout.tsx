"use client";

import { Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton, useUser } from "@clerk/nextjs";
import { LayoutDashboard, Rocket, FileText, Layout, MessageSquare, Settings, ChevronRight, Search, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Rocket, label: "Validate Startup", href: "/dashboard/validate" },
  { icon: FileText, label: "Investor Pitch", href: "/dashboard/pitch" },
  { icon: Layout, label: "Landing Page", href: "/dashboard/landing-copy" },
  { icon: MessageSquare, label: "AI Mentor", href: "/dashboard/mentor" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-black w-full overflow-hidden">
        <Sidebar className="border-r border-white/10 bg-black/50 backdrop-blur-xl">
          <SidebarHeader className="p-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-purple-600 rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Startup<span className="text-purple-500">IQ</span>
              </span>
            </Link>
          </SidebarHeader>

          <SidebarContent className="px-4 py-2">
            <div className="mb-8">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>
            </div>

            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                        isActive 
                          ? "bg-purple-600/10 text-purple-400 border border-purple-500/20" 
                          : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon className={cn("w-5 h-5", isActive ? "text-purple-400" : "text-gray-400")} />
                        <span className="font-medium">{item.label}</span>
                        {isActive && (
                          <motion.div 
                            layoutId="active-pill"
                            className="ml-auto"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </motion.div>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>

            <div className="mt-8 px-4">
              <Link href="/dashboard/validate">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white gap-2 rounded-xl shadow-lg shadow-purple-900/20">
                  <Plus className="w-4 h-4" />
                  New Validation
                </Button>
              </Link>
            </div>
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-4 py-2">
              <UserButton />
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium text-white truncate">{user?.fullName || "Founder"}</span>
                <span className="text-xs text-gray-500 truncate">{user?.primaryEmailAddress?.emailAddress}</span>
              </div>
              <Link href="/dashboard/settings" className="ml-auto text-gray-500 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </Link>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-black to-black">
          <div className="p-4 md:p-8">
            <header className="flex items-center justify-between mb-8 md:hidden">
              <SidebarTrigger className="text-white" />
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-purple-500" />
                <span className="font-bold text-white">StartupIQ</span>
              </div>
              <UserButton />
            </header>
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
