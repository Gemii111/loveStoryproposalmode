"use client";

import { motion } from "framer-motion";
import type { ProposalStory } from "@/types/proposal";

export function HeroSection({ story }: { story: ProposalStory }) {
  return (
    <section className="min-h-screen w-full bg-black flex flex-col items-center justify-center px-6 relative">
      <motion.p
        className="font-serif text-2xl md:text-4xl text-center text-white/95 max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      >
        {story.heroLine}
      </motion.p>
      {story.heroSubline && (
        <motion.p
          className="font-sans text-lg md:text-xl text-white/70 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {story.heroSubline}
        </motion.p>
      )}
      <motion.p
        className="absolute bottom-12 left-0 right-0 text-center text-white/50 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6 }}
      >
        Scroll ↓
      </motion.p>
    </section>
  );
}
