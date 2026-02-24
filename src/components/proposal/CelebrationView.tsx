"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import type { ProposalStory } from "@/types/proposal";

function CelebrationVideo({ src }: { src: string }) {
  const [error, setError] = useState(false);
  return (
    <motion.div
      className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden bg-zinc-900 relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {!error ? (
        <video
          src={src}
          controls
          autoPlay
          className="w-full h-full object-cover"
          playsInline
          preload="metadata"
          onError={() => setError(true)}
        >
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <p className="text-zinc-200 font-medium mb-2">
            Video couldn&apos;t load in the page.
          </p>
          <p className="text-zinc-400 text-sm mb-4">
            This usually happens when the video host blocks embedding. Use a local
            file in <span className="font-mono">public/media</span> or open the
            video directly.
          </p>
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-rose-600 px-6 py-3 text-white font-semibold hover:bg-rose-500 transition"
          >
            Open video
          </a>
        </div>
      )}
    </motion.div>
  );
}

export function CelebrationView({
  story,
  onConfettiComplete,
}: {
  story: ProposalStory;
  onConfettiComplete?: () => void;
}) {
  const [showVideo, setShowVideo] = useState(false);
  const hasFired = useRef(false);

  useEffect(() => {
    if (hasFired.current) return;
    hasFired.current = true;

    const duration = 4 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#e11d48", "#f43f5e", "#fda4af", "#fff"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#e11d48", "#f43f5e", "#fda4af", "#fff"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
      else onConfettiComplete?.();
    };
    frame();
  }, [onConfettiComplete]);

  useEffect(() => {
    const t = setTimeout(() => setShowVideo(!!story.surpriseVideoUrl), 1500);
    return () => clearTimeout(t);
  }, [story.surpriseVideoUrl]);

  return (
    <section className="min-h-screen w-full bg-black flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-block text-6xl md:text-8xl mb-4"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          💍
        </motion.div>
        <h2 className="font-serif text-3xl md:text-5xl text-white">
          She said yes!
        </h2>
        <p className="text-rose-400 text-xl mt-2">
          {story.groomName} & {story.brideName}
        </p>
      </motion.div>

      {showVideo && story.surpriseVideoUrl && (
        <CelebrationVideo src={story.surpriseVideoUrl} />
      )}

      <motion.p
        className="mt-12 text-zinc-500 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Made with{" "}
        <a
          href="https://www.tiktok.com/@luvonline?_r=1&_t=ZS-94C5EfPbqGT"
          target="_blank"
          rel="noreferrer"
          className="text-rose-400 underline-offset-2 hover:underline"
        >
          luvonline
        </a>{" "}
        — Create yours
      </motion.p>
    </section>
  );
}
