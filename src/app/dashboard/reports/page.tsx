"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Rocket, Search, FileText, ArrowRight, Filter, Download, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const reports = [
  { id: "1", name: "EcoStream AI", industry: "SaaS", date: "2024-03-20", score: 88, status: "Validated" },
  { id: "2", name: "HealthPal", industry: "MedTech", date: "2024-03-18", score: 62, status: "High Risk" },
  { id: "3", name: "FinFlow", industry: "FinTech", date: "2024-03-15", score: 75, status: "Promising" },
  { id: "4", name: "EduGen", industry: "EdTech", date: "2024-03-10", score: 81, status: "Validated" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Project Reports</h1>
          <p className="text-gray-400">Manage and export all your AI startup validation reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white/5 border-white/10 text-white">
            <Download className="w-4 h-4 mr-2" />
            Bulk Export
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white">
            Schedule Analysis
          </Button>
        </div>
      </div>

      <Card className="glass-card border-white/10 overflow-hidden">
        <CardHeader className="border-b border-white/5 bg-white/[0.02]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input 
                placeholder="Search by project name..." 
                className="bg-black/20 border-white/10 pl-10 text-white focus:ring-purple-500/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="text-gray-400 hover:text-white text-sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/[0.02]">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest pl-6">Project Name</TableHead>
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Industry</TableHead>
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Date</TableHead>
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">AI Score</TableHead>
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="text-gray-400 font-bold uppercase text-[10px] tracking-widest text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id} className="border-white/5 hover:bg-white/[0.02] group transition-colors">
                  <TableCell className="pl-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-600/10 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                        <Rocket className="w-4 h-4 text-purple-400" />
                      </div>
                      <span className="font-bold text-white">{report.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-400">{report.industry}</TableCell>
                  <TableCell className="text-gray-500 text-sm font-mono">{report.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${report.score > 80 ? 'bg-green-500' : report.score > 70 ? 'bg-blue-500' : 'bg-yellow-500'}`} />
                      <span className="font-bold text-white">{report.score}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`
                      ${report.status === 'Validated' ? 'border-green-500/30 text-green-400 bg-green-500/5' : 
                        report.status === 'Promising' ? 'border-blue-500/30 text-blue-400 bg-blue-500/5' : 
                        'border-red-500/30 text-red-400 bg-red-500/5'}
                    `}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex items-center justify-end gap-2">
                       <Button variant="ghost" size="icon" className="text-gray-500 hover:text-white">
                          <FileText className="w-4 h-4" />
                       </Button>
                       <Button variant="ghost" size="icon" className="text-gray-500 hover:text-white">
                          <MoreHorizontal className="w-4 h-4" />
                       </Button>
                       <Link href="/dashboard/reports/1">
                          <Button size="sm" className="bg-white/5 hover:bg-white/10 text-white border border-white/10">
                            View <ArrowRight className="w-3 h-3 ml-2" />
                          </Button>
                       </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex flex-col items-center justify-center py-12 space-y-4 opacity-50">
         <div className="p-4 bg-white/5 rounded-full border border-white/10">
            <Rocket className="w-8 h-8 text-gray-500" />
         </div>
         <p className="text-gray-400 text-sm">Showing 4 of 12 projects. Load more...</p>
         <Button variant="link" className="text-purple-400">Load More Projects</Button>
      </div>
    </div>
  );
}
