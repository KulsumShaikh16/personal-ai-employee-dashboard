"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import GlassCard from "@/components/glass-card";
import ParticlesBackground from "@/components/particles-background";
import { CheckCircle, XCircle, Mail, Linkedin, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface ApprovalItem {
  id: string;
  title: string;
  type: "email" | "linkedin";
  status: "pending_approval";
  date: string;
  content: string;
}

export default function ApprovalsPage() {
  const router = useRouter();
  const [items, setItems] = useState<ApprovalItem[]>([
    {
      id: "DRAFT_001",
      title: "LinkedIn Post: AI Trends 2024",
      type: "linkedin",
      status: "pending_approval",
      date: "2024-02-23",
      content: "Excited to share insights on the latest AI trends transforming the industry...",
    },
    {
      id: "DRAFT_002",
      title: "Email Reply: Partnership Proposal",
      type: "email",
      status: "pending_approval",
      date: "2024-02-23",
      content: "Thank you for reaching out. We're interested in exploring this partnership...",
    },
    {
      id: "DRAFT_003",
      title: "LinkedIn Post: Product Launch",
      type: "linkedin",
      status: "pending_approval",
      date: "2024-02-22",
      content: "Big news! We're launching our new product next week. Stay tuned for updates...",
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("authenticated");
    if (!auth) {
      router.push("/");
    }
  }, [router]);

  const handleApprove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    // Show success notification
    alert(`Approved: ${id}`);
  };

  const handleReject = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    // Show rejection notification
    alert(`Rejected: ${id}`);
  };

  const getIcon = (type: string) => {
    return type === "email" ? Mail : Linkedin;
  };

  const getColor = (type: string) => {
    return type === "email" ? "cyan" : "blue";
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
            Approvals
          </h1>
          <p className="text-gray-400">Review and approve AI-generated content</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {items.map((item, index) => {
            const Icon = getIcon(item.type);
            const color = getColor(item.type);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-${color}-500/20 border border-${color}-500/30`}>
                      <Icon className={`w-6 h-6 text-${color}-400`} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.date}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 font-semibold">
                          Pending Approval
                        </span>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
                        <p className="text-gray-300 text-sm leading-relaxed">{item.content}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleApprove(item.id)}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg font-semibold text-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(item.id)}
                      className="flex-1 py-3 bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/30 rounded-lg font-semibold text-red-400 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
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
            <CheckCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No pending approvals</p>
          </motion.div>
        )}
      </main>
    </div>
  );
}
