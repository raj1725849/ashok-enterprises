/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, Mail } from "lucide-react";

const ADMIN_EMAIL = "admin@ashok.com";
const ADMIN_PASSWORD = "ashok123";

interface AdminLoginModalProps {
  onLogin: () => void;
}

export default function AdminLoginModal({ onLogin }: AdminLoginModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-admin-login', handleOpen);
    return () => window.removeEventListener('open-admin-login', handleOpen);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      onLogin();
      setIsOpen(false);
      setEmail("");
      setPassword("");
      setError("");
    } else {
      setError("Invalid credentials");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-brand-darkest/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0,
            x: isShaking ? [0, -10, 10, -10, 10, 0] : 0
          }}
          transition={{
            x: { duration: 0.4, ease: "linear" },
            default: { type: "spring", damping: 25, stiffness: 300 }
          }}
          className="relative w-full max-w-md bg-brand-darkest border border-brand-medium rounded-[16px] p-10 shadow-2xl"
        >
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-brand-medium hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl text-brand-off-white mb-2">Admin Login</h2>
            <p className="text-brand-medium text-xs uppercase tracking-widest font-bold">Access Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-medium" size={18} />
                <input 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ashok.com"
                  className="w-full bg-brand-dark border border-brand-medium/30 rounded-lg py-3.5 pl-12 pr-4 text-brand-off-white placeholder:text-brand-medium/50 focus:outline-none focus:border-brand-light-green/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-medium" size={18} />
                <input 
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-brand-dark border border-brand-medium/30 rounded-lg py-3.5 pl-12 pr-4 text-brand-off-white placeholder:text-brand-medium/50 focus:outline-none focus:border-brand-light-green/50 transition-colors"
                />
              </div>
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs font-bold text-center"
              >
                {error}
              </motion.p>
            )}

            <button 
              type="submit"
              className="w-full bg-brand-light-green text-brand-darkest font-bold py-4 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-brand-light-green/20 uppercase tracking-widest text-xs"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
