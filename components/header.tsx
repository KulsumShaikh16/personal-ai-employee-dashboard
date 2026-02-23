"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Eye, Clock, CheckCircle, Linkedin, LogOut } from "lucide-react";
import ThemeToggle from "./theme-toggle";
import { motion } from "framer-motion";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/watchers", label: "Watchers", icon: Eye },
  { href: "/pending", label: "Pending", icon: Clock },
  { href: "/approvals", label: "Approvals", icon: CheckCircle },
  { href: "/linkedin", label: "LinkedIn", icon: Linkedin },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-black/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-[family-name:var(--font-orbitron)]"
            >
              AI Employee Vault
            </motion.h1>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                      : "text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="p-2 rounded-lg bg-gray-800/50 border border-red-500/20 hover:border-red-500/50 transition-all hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5 text-red-400" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
