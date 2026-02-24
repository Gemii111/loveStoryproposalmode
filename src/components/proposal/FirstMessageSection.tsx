"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ChatMessage } from "@/types/proposal";

export function FirstMessageSection({ messages }: { messages: ChatMessage[] }) {
  const [visible, setVisible] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    messages.forEach((msg) => {
      const t = setTimeout(() => {
        setVisible((prev) => new Set(prev).add(msg.id));
      }, msg.delay ?? 0);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, [messages]);

  return (
    <section className="min-h-screen w-full bg-zinc-950 flex flex-col items-center justify-center px-6 py-20">
      <motion.h2
        className="font-serif text-2xl md:text-3xl text-white/90 mb-12"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        💌 First message
      </motion.h2>
      <div className="w-full max-w-md space-y-3">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) =>
            visible.has(msg.id) ? (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.sender === "him" ? -20 : 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.35 }}
                className={`flex ${msg.sender === "her" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-lg ${
                    msg.sender === "him"
                      ? "bg-zinc-700 text-white rounded-bl-md"
                      : "bg-rose-600/90 text-white rounded-br-md"
                  }`}
                >
                  <p className="text-sm md:text-base">{msg.text}</p>
                  <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                </div>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
