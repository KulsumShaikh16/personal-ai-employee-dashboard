"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import GlassCard from "@/components/glass-card";
import ParticlesBackground from "@/components/particles-background";
import { Clock, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface PendingItem {
  id: string;
  title: string;
  type: "email" | "whatsapp";
  status: "needs_action";
  date: string;
  preview: string;
}

export default function PendingPage() {
  const router = useRouter();
  const [items, setItems] = useState<PendingItem[]>([
    {
      id: "EMAIL_19bdd230636fdf29",
      title: "Project Update Request",
      type: "email",
      status: "needs_action",
      date: "2024-02-23",
      preview: "Need response about Q1 deliverables...",
    },
    {
      id: "EMAIL_19c25ecc4187ae90",
      title: "Meeting Confirmation",
      type: "email",
      status: "needs_action",
      date: "2024-02-23",
      preview: "Please confirm your availability for...",
    },
    {
      id: "WHATSAPP_001",
      title: "Client Follow-up",
      type: "whatsapp",
      status: "needs_action",
      date: "2024-02-23",
      preview: "Waiting for proposal feedback...",
    },
    {
      id: "EMAIL_19c30cb43bf54141",
      title: "Invoice Approval",
      type: "email",
      status: "needs_action",
      date: "2024-02-22",
      preview: "Please review and approve invoice #1234...",
    },
    {
      id: "EMAIL_19c394047b1f866c",
      title: "Team Sync Request",
      type: "email",
      status: "needs_action",
      date: "2024-02-22",
      preview: "Schedule weekly team sync meeting...",
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("authenticated");
    if (!auth) {
      router.push("/");
    }
  }, [router]);

  const getIcon = (type: string) => {
    return type === "email" ? Mail : MessageCircle;
  };

  const getColor = (type: string) => {
    return type === "email" ? "cyan" : "green";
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
            Pending Actions
          </h1>
          <p className="text-gray-400">Items requiring your attention</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item, index) => {
            const Icon = getIcon(item.type);
            const color = getColor(item.type);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`p-3 rounded-lg bg-${color}-500/20 border border-${color}-500/30`}>
                        <Icon className={`w-6 h-6 text-${color}-400`} />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-400 text-sm mb-2">{item.preview}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.date}
                          </span>
                          <span className="px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 font-semibold">
                            Needs Action
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2 whitespace-nowrap"
                      onClick={() => alert(`Opening ${item.id}`)}
                    >
                      <span>View</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {items.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No pending actions</p>
          </motion.div>
        )}
      </main>
    </div>
  );
}
