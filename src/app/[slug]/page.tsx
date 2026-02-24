import { getStoryBySlug } from "@/data/stories";
import { ProposalView } from "@/components/proposal/ProposalView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProposalPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  return <ProposalView story={story} />;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  return {
    title: `${story.groomName} & ${story.brideName} — LoveStory`,
    description: "A love story. Will you marry me?",
  };
}
