"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { scale: 1.02, boxShadow: "0 0 30px rgba(0, 240, 255, 0.3)" } : {}}
      className={`
        relative overflow-hidden rounded-xl border border-cyan-500/20
        bg-gradient-to-br from-gray-900/80 to-gray-800/80
        backdrop-blur-xl p-6 shadow-xl
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
