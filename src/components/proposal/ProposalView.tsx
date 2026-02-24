"use client";

import { useEffect, useState } from "react";
import { HeroSection } from "./HeroSection";
import { FirstMessageSection } from "./FirstMessageSection";
import { MomentsSection } from "./MomentsSection";
import { FinalSection } from "./FinalSection";
import { CelebrationView } from "./CelebrationView";
import { AudioPlayer } from "./AudioPlayer";
import type { ProposalStory } from "@/types/proposal";

export function ProposalView({ story }: { story: ProposalStory }) {
  const [saidYes, setSaidYes] = useState(false);

  // Simple client-side analytics: track opens per slug.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const slug = story.slug;
    const now = new Date().toISOString();
    const openKey = `lovestory_open_${slug}`;
    const openCountKey = `lovestory_open_count_${slug}`;

    try {
      window.localStorage.setItem(openKey, now);
      const currentCount = Number(window.localStorage.getItem(openCountKey) ?? "0");
      window.localStorage.setItem(openCountKey, String(currentCount + 1));
    } catch {
      // Ignore storage errors (private mode, etc.)
    }
  }, [story.slug]);

  const handleYes = () => {
    setSaidYes(true);
    if (typeof window === "undefined") return;
    const slug = story.slug;
    const yesKey = `lovestory_yes_${slug}`;
    const yesCountKey = `lovestory_yes_count_${slug}`;
    const now = new Date().toISOString();
    try {
      window.localStorage.setItem(yesKey, now);
      const currentCount = Number(window.localStorage.getItem(yesCountKey) ?? "0");
      window.localStorage.setItem(yesCountKey, String(currentCount + 1));
    } catch {
      // Ignore storage errors.
    }
  };

  if (saidYes) {
    return (
      <>
        <CelebrationView story={story} />
      </>
    );
  }

  return (
    <>
      <AudioPlayer src={story.musicUrl} autoPlay />
      <HeroSection story={story} />
      <FirstMessageSection messages={story.firstMessages} />
      <MomentsSection moments={story.moments} />
      <FinalSection
        questionText={story.questionText}
        questionSubtext={story.questionSubtext ?? "Will you marry me?"}
        onYes={handleYes}
      />
    </>
  );
}
