"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Mail, Phone, Calendar } from "lucide-react";
import toast from "react-hot-toast";

type Lead = {
  id: number;
  name: string;
  email: string;
  instagram_or_phone: string;
  message: string;
  created_at: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/leads", {
        headers: {
          Authorization: `Bearer ${password}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Authentication failed");
        setIsLoading(false);
        return;
      }

      setLeads(data.leads);
      setIsAuthenticated(true);
      toast.success("Successfully authenticated");
    } catch (error) {
      toast.error("Failed to fetch leads");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center p-4 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(26, 20, 70, 0.08) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(110, 231, 183, 0.35) 0%, transparent 50%)",
          }}
        />
        <Card className="w-full max-w-md bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-xl rounded-3xl relative z-10">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-[#0F172A]">Admin Dashboard</CardTitle>
            <CardDescription className="text-center text-slate-600">
              Enter your password to view leads.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white border-slate-200 text-slate-900 rounded-xl"
              />
              <Button
                type="submit"
                className="w-full rounded-full bg-[#0B0F19] text-white hover:bg-slate-800"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Access Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] via-[#F0FDF4]/60 to-[#F8FAFC] text-[#0F172A] p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Leads Dashboard
            </h1>
            <p className="text-slate-600 mt-1">You have {leads.length} potential clients.</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setIsAuthenticated(false)}
            className="rounded-full border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
          >
            Logout
          </Button>
        </div>

        {leads.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-300 bg-white/60 rounded-3xl">
            <p className="text-slate-600">
              No leads found yet. Once someone fills out your contact form, they will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leads.map((lead) => (
              <Card
                key={lead.id}
                className="bg-white/85 backdrop-blur-md border-slate-200/80 shadow-sm rounded-3xl flex flex-col"
              >
                <CardHeader className="pb-4 border-b border-slate-100">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl font-semibold text-[#0F172A] truncate pr-2">
                      {lead.name}
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/15 text-emerald-700 shrink-0 rounded-full"
                    >
                      New Lead
                    </Badge>
                  </div>
                  <div className="flex items-center text-slate-500 text-sm mt-2">
                    <Calendar className="w-4 h-4 mr-2 shrink-0" />
                    {new Date(lead.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </CardHeader>
                <CardContent className="pt-4 flex-grow flex flex-col space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-slate-700">
                      <Mail className="w-4 h-4 mr-3 text-slate-400 shrink-0" />
                      <a
                        href={`mailto:${lead.email}`}
                        className="hover:text-[#0F172A] truncate transition-colors"
                      >
                        {lead.email}
                      </a>
                    </div>
                    {lead.instagram_or_phone && (
                      <div className="flex items-center text-sm text-slate-700">
                        <Phone className="w-4 h-4 mr-3 text-slate-400 shrink-0" />
                        <span className="truncate">{lead.instagram_or_phone}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-500 mb-2">Message:</p>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap break-words bg-slate-50 border border-slate-200/70 p-3 rounded-xl">
                      {lead.message || "No message provided."}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
