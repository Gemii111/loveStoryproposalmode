"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FinalSectionProps {
  questionText: string;
  questionSubtext: string;
  onYes: () => void;
}

export function FinalSection({
  questionText,
  questionSubtext,
  onYes,
}: FinalSectionProps) {
  return (
    <section className="min-h-screen w-full bg-zinc-950 flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="font-serif text-3xl md:text-5xl text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {questionText}
        </motion.p>
        <motion.p
          className="font-serif text-2xl md:text-4xl text-rose-400 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {questionSubtext}
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <motion.button
            type="button"
            onClick={onYes}
            className="rounded-full bg-rose-600 px-10 py-4 text-white font-semibold text-lg hover:bg-rose-500 transition shadow-lg shadow-rose-900/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            ✅ Yes
          </motion.button>
          <motion.button
            type="button"
            className="rounded-full border border-zinc-600 px-10 py-4 text-zinc-400 font-medium hover:border-zinc-500 hover:text-zinc-300 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            ❌ Think again 😄
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
