import type { ProposalStory } from "@/types/proposal";

export const defaultStory: ProposalStory = {
  slug: "demo",
  groomName: "Ali",
  brideName: "Nour",
  heroLine: "I want to tell you a story…",
  heroSubline: "Our story.",
  firstMessages: [
    { id: "1", sender: "him", text: "Hey, is this Nour?", time: "10:32 AM", delay: 0 },
    { id: "2", sender: "her", text: "Yes, who's this? 😊", time: "10:33 AM", delay: 800 },
    { id: "3", sender: "him", text: "Ali. We met at Sarah's party?", time: "10:34 AM", delay: 1600 },
    { id: "4", sender: "her", text: "Oh yes! Hi Ali 👋", time: "10:35 AM", delay: 2400 },
    { id: "5", sender: "him", text: "First message. First hi. The start of everything.", time: "10:36 AM", delay: 3200 },
  ],
  moments: [
    {
      id: "m1",
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
      caption: "Our first coffee together",
      date: "March 2023",
    },
    {
      id: "m2",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
      caption: "Best trip ever",
      date: "Summer 2023",
    },
    {
      id: "m3",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
      caption: "Every moment with you",
      date: "Always",
    },
  ],
  questionText: "Nour...",
  questionSubtext: "Will you marry me?",
  surpriseVideoUrl: undefined,
  musicUrl: undefined,
  musicCredit: undefined,
  unlockRequired: false,
};

export const aliNourStory: ProposalStory = {
  ...defaultStory,
  slug: "ali-nour",
  groomName: "Ali",
  brideName: "Nour",
  heroLine: "I want to tell you a story…",
  heroSubline: "Our story.",
  firstMessages: [
    { id: "1", sender: "him", text: "Hey, is this Nour?", time: "10:32 AM", delay: 0 },
    { id: "2", sender: "her", text: "Yes, who's this? 😊", time: "10:33 AM", delay: 800 },
    { id: "3", sender: "him", text: "Ali. We met at Sarah's party?", time: "10:34 AM", delay: 1600 },
    { id: "4", sender: "her", text: "Oh yes! Hi Ali 👋", time: "10:35 AM", delay: 2400 },
    { id: "5", sender: "him", text: "That was the first message. The first hi. The start of everything.", time: "10:36 AM", delay: 3200 },
  ],
  moments: [
    {
      id: "m1",
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
      caption: "Our first coffee together",
      date: "March 2023",
    },
    {
      id: "m2",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
      caption: "Best trip ever",
      date: "Summer 2023",
    },
    {
      id: "m3",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
      caption: "Every moment with you",
      date: "Always",
    },
  ],
  questionText: "Nour...",
  questionSubtext: "Will you marry me?",
  musicUrl: "https://download.samplelib.com/mp3/sample-3s.mp3",
  musicCredit: "Demo track from samplelib.com — replace with your own file later.",
  surpriseVideoUrl: "/media/my-surprise.mp4",
  unlockRequired: false,
};

const storiesMap: Record<string, ProposalStory> = {
  demo: defaultStory,
  "ali-nour": aliNourStory,
};

function capitalizeName(s: string): string {
  return s
    .split(/[- ]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

export function getStoryBySlug(slug: string): ProposalStory {
  const normalized = slug.toLowerCase().replace(/\s+/g, "-");
  return (
    storiesMap[normalized] ?? {
      ...defaultStory,
      slug: normalized,
      brideName: capitalizeName(slug),
      questionText: capitalizeName(slug) + "...",
      questionSubtext: "Will you marry me?",
    }
  );
}

export function getAllSlugs(): string[] {
  return Object.keys(storiesMap);
}
