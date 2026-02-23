"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import GlassCard from "@/components/glass-card";
import ParticlesBackground from "@/components/particles-background";
import { Activity, CheckCircle, Clock, Eye, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    watchersActive: 2,
    watchersTotal: 2,
    pendingActions: 0,
    pendingApprovals: 0,
    recentActivity: 0,
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = localStorage.getItem("authenticated");
    if (!auth) {
      router.push("/");
      return;
    }

    // Fetch real data from API
    fetch('/api/vault/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data.stats);
        setRecentActivities(data.recentActivity);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching stats:', error);
        setLoading(false);
      });
  }, [router]);

  const statCards = [
    {
      title: "Active Watchers",
      value: `${stats.watchersActive}/${stats.watchersTotal}`,
      icon: Eye,
      color: "cyan",
      trend: "+100%",
    },
    {
      title: "Pending Actions",
      value: stats.pendingActions,
      icon: Clock,
      color: "yellow",
      trend: "+2 today",
    },
    {
      title: "Awaiting Approval",
      value: stats.pendingApprovals,
      icon: CheckCircle,
      color: "purple",
      trend: "3 new",
    },
    {
      title: "Recent Activity",
      value: stats.recentActivity,
      icon: Activity,
      color: "green",
      trend: "+5 this week",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen relative flex items-center justify-center">
        <ParticlesBackground />
        <div className="text-cyan-400 text-xl">Loading vault data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <ParticlesBackground />
      <Header />

      <main className="container mx-auto px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2 font-[family-name:var(--font-orbitron)]">
            Dashboard
          </h1>
          <p className="text-gray-400">Welcome back to your AI Employee Vault</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{card.title}</p>
                      <p className="text-3xl font-bold text-white mb-2">{card.value}</p>
                      <div className="flex items-center gap-1 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">{card.trend}</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg bg-${card.color}-500/20 border border-${card.color}-500/30`}>
                      <Icon className={`w-6 h-6 text-${card.color}-400`} />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard hover={false}>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Recent Activity
              </h2>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex-1">
                      <p className="text-white text-sm">{activity.message}</p>
                      <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        activity.status === "approved"
                          ? "bg-green-500/20 text-green-400"
                          : activity.status === "pending"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard hover={false}>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-cyan-400" />
                Watcher Status
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <div>
                      <p className="text-white font-semibold">Gmail Watcher</p>
                      <p className="text-gray-500 text-xs">Last checked: 2 min ago</p>
                    </div>
                  </div>
                  <span className="text-green-400 text-sm font-semibold">Active</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <div>
                      <p className="text-white font-semibold">WhatsApp Watcher</p>
                      <p className="text-gray-500 text-xs">Last checked: 5 min ago</p>
                    </div>
                  </div>
                  <span className="text-green-400 text-sm font-semibold">Active</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
