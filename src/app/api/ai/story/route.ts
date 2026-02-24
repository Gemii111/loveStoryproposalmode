import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));

  const {
    groomName = "Ali",
    brideName = "Nour",
    howYouMet = "",
    favoriteMemory = "",
    whatYouLove = "",
    language = "en",
  } = body as {
    groomName?: string;
    brideName?: string;
    howYouMet?: string;
    favoriteMemory?: string;
    whatYouLove?: string;
    language?: "en" | "ar";
  };

  if (language === "ar") {
    const heroLine = `عايز أحكيلِك حكاية…`;
    const heroSubline = `حكايتنا أنا ${groomName} و ${brideName}.`;

    const questionText = `${brideName}…`;
    const questionSubtext = "تتجوزيني؟";

    const intro = howYouMet
      ? `كل حاجة بدأت لما ${howYouMet.trim()}.`
      : `كل حاجة بدأت من أول Hi بينا.`;

    const memory = favoriteMemory
      ? `وأجمل لحظة بالنسبالي كانت لما ${favoriteMemory.trim()}.`
      : `ومن يومها وكل لحظة معاكي بقت ذكرى حلوة.`;

    const love = whatYouLove
      ? `أكتر حاجة بحبها فيكي إن ${whatYouLove.trim()}.`
      : `أكتر حاجة بحبها فيكي إنك دايمًا على طبيعتِك.`;

    return NextResponse.json({
      heroLine,
      heroSubline,
      questionText,
      questionSubtext,
      longText: `${intro} ${memory} ${love}`,
    });
  }

  const heroLine = "I want to tell you a story…";
  const heroSubline = `Our story. ${groomName} & ${brideName}.`;

  const questionText = `${brideName}...`;
  const questionSubtext = "Will you marry me?";

  const intro = howYouMet
    ? `It all started when ${howYouMet.trim()}.`
    : `It all started with a simple \"Hi\".`;

  const memory = favoriteMemory
    ? `My favorite memory with you is when ${favoriteMemory.trim()}.`
    : `Since then, every little moment with you became my favorite memory.`;

  const love = whatYouLove
    ? `What I love most about you is that ${whatYouLove.trim()}.`
    : `What I love most about you is how you make every place feel like home.`;

  return NextResponse.json({
    heroLine,
    heroSubline,
    questionText,
    questionSubtext,
    longText: `${intro} ${memory} ${love}`,
  });
}

