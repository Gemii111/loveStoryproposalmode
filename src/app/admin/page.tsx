"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllSlugs, getStoryBySlug } from "@/data/stories";

interface AnalyticsSnapshot {
  lastOpenedAt?: string;
  openCount: number;
  lastYesAt?: string;
  yesCount: number;
}

export default function AdminPage() {
  const slugs = getAllSlugs();
  const [analytics, setAnalytics] = useState<Record<string, AnalyticsSnapshot>>(
    {}
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const snapshot: Record<string, AnalyticsSnapshot> = {};
    slugs.forEach((slug) => {
      const lastOpenedAt =
        window.localStorage.getItem(`lovestory_open_${slug}`) ?? undefined;
      const openCount = Number(
        window.localStorage.getItem(`lovestory_open_count_${slug}`) ?? "0"
      );
      const lastYesAt =
        window.localStorage.getItem(`lovestory_yes_${slug}`) ?? undefined;
      const yesCount = Number(
        window.localStorage.getItem(`lovestory_yes_count_${slug}`) ?? "0"
      );
      snapshot[slug] = { lastOpenedAt, openCount, lastYesAt, yesCount };
    });
    setAnalytics(snapshot);
  }, [slugs]);

  return (
    <main className="min-h-screen bg-zinc-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-2xl font-bold mb-2">LoveStory — Admin</h1>
        <p className="text-zinc-400 text-sm mb-8">
          Hidden control panel. Manage stories and see simple client-side
          analytics.
        </p>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">Live stories</h2>
          <ul className="space-y-4">
            {slugs.map((slug) => {
              const story = getStoryBySlug(slug);
              const stats = analytics[slug];
              return (
                <li
                  key={slug}
                  className="border border-zinc-800 rounded-lg p-4 bg-zinc-900/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <Link
                        href={`/${slug}`}
                        className="text-rose-400 hover:underline"
                      >
                        /{slug}
                      </Link>
                      <span className="text-zinc-500 ml-2 text-sm">
                        {story.groomName} &amp; {story.brideName}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-zinc-300">
                    <div className="space-y-1">
                      <p className="font-semibold text-zinc-200">Analytics</p>
                      <p>
                        Opens:{" "}
                        <span className="font-mono">
                          {stats?.openCount ?? 0}
                        </span>
                      </p>
                      <p>
                        Last opened at:{" "}
                        <span className="font-mono">
                          {stats?.lastOpenedAt ?? "-"}
                        </span>
                      </p>
                      <p>
                        YES clicks:{" "}
                        <span className="font-mono">
                          {stats?.yesCount ?? 0}
                        </span>
                      </p>
                      <p>
                        Last YES at:{" "}
                        <span className="font-mono">
                          {stats?.lastYesAt ?? "-"}
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="border border-zinc-700 rounded-lg p-4 text-zinc-400 text-sm mb-8">
          <p className="font-medium text-zinc-200 mb-2">
            AI Story helper (planned)
          </p>
          <p>
            Use the API route <code className="font-mono">/api/ai/story</code>{" "}
            to generate proposal copy from a few inputs. This panel can be
            extended into a full editor.
          </p>
        </section>

        <Link
          href="/"
          className="inline-block mt-2 text-zinc-500 hover:text-white text-sm"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
