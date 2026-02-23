"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import GlassCard from "@/components/glass-card";
import ParticlesBackground from "@/components/particles-background";
import { Eye, Mail, MessageCircle, Power, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function WatchersPage() {
  const router = useRouter();
  const [watchers, setWatchers] = useState([
    {
      id: 1,
      name: "Gmail Watcher",
      type: "email",
      icon: Mail,
      status: "active",
      lastChecked: "2 min ago",
      emailsProcessed: 47,
      interval: "5 minutes",
    },
    {
      id: 2,
      name: "WhatsApp Watcher",
      type: "whatsapp",
      icon: MessageCircle,
      status: "active",
      lastChecked: "5 min ago",
      emailsProcessed: 23,
      interval: "10 minutes",
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("authenticated");
    if (!auth) {
      router.push("/");
    }
  }, [router]);

  const toggleWatcher = (id: number) => {
    setWatchers((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, status: w.status === "active" ? "inactive" : "active" }
          : w
      )
    );
  };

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
            Watchers
          </h1>
          <p className="text-gray-400">Monitor and control your AI watchers</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {watchers.map((watcher, index) => {
            const Icon = watcher.icon;
            return (
              <motion.div
                key={watcher.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard>
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-xl bg-cyan-500/20 border border-cyan-500/30">
                        <Icon className="w-8 h-8 text-cyan-400" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">{watcher.name}</h2>
                        <div className="flex items-center gap-2 mt-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              watcher.status === "active"
                                ? "bg-green-400 animate-pulse"
                                : "bg-gray-500"
                            }`}
                          />
                          <span
                            className={`text-sm font-semibold ${
                              watcher.status === "active" ? "text-green-400" : "text-gray-500"
                            }`}
                          >
                            {watcher.status === "active" ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleWatcher(watcher.id)}
                      className={`p-3 rounded-lg transition-all ${
                        watcher.status === "active"
                          ? "bg-green-500/20 border border-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                          : "bg-gray-700/50 border border-gray-600/30 hover:shadow-[0_0_20px_rgba(107,114,128,0.3)]"
                      }`}
                    >
                      <Power
                        className={`w-6 h-6 ${
                          watcher.status === "active" ? "text-green-400" : "text-gray-400"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                        <p className="text-gray-400 text-sm mb-1">Last Checked</p>
                        <p className="text-white font-semibold">{watcher.lastChecked}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                        <p className="text-gray-400 text-sm mb-1">Check Interval</p>
                        <p className="text-white font-semibold">{watcher.interval}</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                      <p className="text-gray-400 text-sm mb-1">Items Processed</p>
                      <p className="text-white font-semibold text-2xl">{watcher.emailsProcessed}</p>
                    </div>

                    <button
                      className="w-full py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg font-semibold text-cyan-400 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center justify-center gap-2"
                      disabled={watcher.status === "inactive"}
                    >
                      <RefreshCw className="w-4 h-4" />
                      Check Now
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
