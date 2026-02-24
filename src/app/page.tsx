import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-dark)] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-4">
        LoveStory
      </h1>
      <p className="text-zinc-400 text-lg mb-8 max-w-md">
        Proposal & Wedding Invitation — Your story, one link.
      </p>
      <div className="flex justify-center">
        <Link
          href="/ali-nour"
          className="rounded-full bg-rose-600 px-8 py-3 text-white font-medium hover:bg-rose-500 transition"
        >
          Ali & Nour
        </Link>
      </div>
      <p className="mt-12 text-zinc-500 text-sm">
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
      </p>
    </main>
  );
}
