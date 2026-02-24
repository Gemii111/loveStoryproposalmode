export interface ChatMessage {
  id: string;
  sender: "him" | "her";
  text: string;
  time: string;
  delay?: number;
}

export interface Moment {
  id: string;
  image: string;
  caption?: string;
  date?: string;
}

export interface ProposalStory {
  slug: string;
  groomName: string;
  brideName: string;
  heroLine: string;
  heroSubline?: string;
  firstMessages: ChatMessage[];
  moments: Moment[];
  questionText: string;
  questionSubtext?: string;
  surpriseVideoUrl?: string;
  musicUrl?: string;
  musicCredit?: string;
  unlockRequired?: boolean;
  secretCode?: string;
  unlockAt?: string;
}
