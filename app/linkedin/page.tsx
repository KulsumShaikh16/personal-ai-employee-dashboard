"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import GlassCard from "@/components/glass-card";
import ParticlesBackground from "@/components/particles-background";
import { Linkedin, Send, FileText, TrendingUp, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface LinkedInPost {
  id: string;
  content: string;
  status: "draft" | "posted";
  date: string;
  likes?: number;
  comments?: number;
}

export default function LinkedInPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"drafts" | "history">("drafts");
  const [newPost, setNewPost] = useState("");

  const [drafts, setDrafts] = useState<LinkedInPost[]>([
    {
      id: "DRAFT_001",
      content: "Excited to share insights on the latest AI trends transforming the industry in 2024...",
      status: "draft",
      date: "2024-02-23",
    },
    {
      id: "DRAFT_002",
      content: "Big news! We're launching our new product next week. Stay tuned for updates...",
      status: "draft",
      date: "2024-02-22",
    },
  ]);

  const [history, setHistory] = useState<LinkedInPost[]>([
    {
      id: "POST_001",
      content: "Just wrapped up an amazing conference on AI and automation. Key takeaways...",
      status: "posted",
      date: "2024-02-20",
      likes: 142,
      comments: 23,
    },
    {
      id: "POST_002",
      content: "Reflecting on the journey of building our AI employee system. Here's what we learned...",
      status: "posted",
      date: "2024-02-18",
      likes: 89,
      comments: 15,
    },
    {
      id: "POST_003",
      content: "Thrilled to announce our team has grown! Welcome to our new AI specialists...",
      status: "posted",
      date: "2024-02-15",
      likes: 201,
      comments: 34,
    },
  ]);

  useEffect(() => {
    const auth = localStorage.getItem("authenticated");
    if (!auth) {
      router.push("/");
    }
  }, [router]);

  const handlePostNow = (id: string) => {
    const draft = drafts.find((d) => d.id === id);
    if (draft) {
      setHistory([
        {
          ...draft,
          status: "posted",
          likes: 0,
          comments: 0,
        },
        ...history,
      ]);
      setDrafts(drafts.filter((d) => d.id !== id));
      alert("Post published successfully!");
    }
  };

  const handleCreateDraft = () => {
    if (newPost.trim()) {
      const newDraft: LinkedInPost = {
        id: `DRAFT_${Date.now()}`,
        content: newPost,
        status: "draft",
        date: new Date().toISOString().split("T")[0],
      };
      setDrafts([newDraft, ...drafts]);
      setNewPost("");
      alert("Draft created successfully!");
    }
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
            LinkedIn Manager
          </h1>
          <p className="text-gray-400">Create, schedule, and track your LinkedIn posts</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Posts</p>
                <p className="text-3xl font-bold text-white">{history.length}</p>
              </div>
              <FileText className="w-8 h-8 text-cyan-400" />
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Engagement</p>
                <p className="text-3xl font-bold text-white">
                  {history.reduce((acc, post) => acc + (post.likes || 0) + (post.comments || 0), 0)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Drafts</p>
                <p className="text-3xl font-bold text-white">{drafts.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-400" />
            </div>
          </GlassCard>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <GlassCard hover={false}>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-cyan-400" />
              Create New Post
            </h2>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full h-32 px-4 py-3 bg-gray-900/50 border border-cyan-500/20 rounded-lg focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-all text-white placeholder-gray-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleCreateDraft}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg font-semibold text-cyan-400 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
              >
                Save as Draft
              </button>
              <button
                onClick={() => {
                  handleCreateDraft();
                  // Simulate immediate post
                }}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all"
              >
                Post Now
              </button>
            </div>
          </GlassCard>
        </motion.div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("drafts")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "drafts"
                ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                : "bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-white"
            }`}
          >
            Drafts ({drafts.length})
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "history"
                ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                : "bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-white"
            }`}
          >
            Post History ({history.length})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {activeTab === "drafts" &&
            drafts.map((draft, index) => (
              <motion.div
                key={draft.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <Linkedin className="w-6 h-6 text-blue-400 mt-1" />
                    <div className="flex-1">
                      <p className="text-gray-300 mb-3 leading-relaxed">{draft.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500 text-sm">{draft.date}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handlePostNow(draft.id)}
                            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all text-sm"
                          >
                            Post Now
                          </button>
                          <button className="px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg font-semibold text-gray-400 hover:text-white transition-all text-sm">
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

          {activeTab === "history" &&
            history.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <Linkedin className="w-6 h-6 text-blue-400 mt-1" />
                    <div className="flex-1">
                      <p className="text-gray-300 mb-3 leading-relaxed">{post.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500 text-sm">{post.date}</span>
                        <div className="flex gap-4 text-sm">
                          <span className="text-green-400 font-semibold">
                            {post.likes} likes
                          </span>
                          <span className="text-purple-400 font-semibold">
                            {post.comments} comments
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
        </div>
      </main>
    </div>
  );
}
