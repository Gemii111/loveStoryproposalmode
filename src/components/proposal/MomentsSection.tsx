"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Moment } from "@/types/proposal";

export function MomentsSection({ moments }: { moments: Moment[] }) {
  return (
    <section className="min-h-screen w-full bg-black py-24 px-6">
      <motion.h2
        className="font-serif text-2xl md:text-4xl text-center text-white/95 mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ❤️ Our moments
      </motion.h2>
      <div className="max-w-4xl mx-auto grid gap-12 md:gap-16">
        {moments.map((moment, i) => (
          <motion.article
            key={moment.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-800">
              <Image
                src={moment.image}
                alt={moment.caption ?? "Moment"}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
            {moment.caption && (
              <p className="text-white/90 mt-4 font-medium">{moment.caption}</p>
            )}
            {moment.date && (
              <p className="text-white/50 text-sm mt-1">{moment.date}</p>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
