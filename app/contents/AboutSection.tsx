import { useEffect, useState } from "react";
import { ArrowUpRight, Bike, ChessKnight } from "lucide-react";
import { Section } from "../components/Section";

type ChessStats = Partial<Record<"chess_rapid" | "chess_blitz" | "chess_daily", { last?: { rating?: number } }>>;

const chessFormats = [
  { label: "Daily", key: "chess_daily" },
  { label: "Rapid", key: "chess_rapid" },
  { label: "Blitz", key: "chess_blitz" },
] as const;

export const AboutSection = () => {
  const [stats, setStats] = useState<ChessStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://api.chess.com/pub/player/sahil279/stats", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Chess.com ratings unavailable");
        return response.json() as Promise<ChessStats>;
      })
      .then(setStats)
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <Section title="About me" eyebrow="The person behind the pixels" id="about">
      <p className="text-lg leading-relaxed">
        As a senior frontend engineer, I build design systems, lead teams, and
        improve the performance of web and mobile products. My experience
        spans payments, wallets, and real-time analytics.
      </p>
      <div className="grid gap-8 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-5 md:gap-y-3">
        <div className="flex flex-col gap-3 md:row-span-2 md:grid md:grid-rows-subgrid">
          <p className="text-lg leading-relaxed">Outside of work, I enjoy playing chess. Here are my current Chess.com ratings.</p>
          <a href="https://www.chess.com/member/sahil279" target="_blank" rel="noreferrer" className="group flex flex-1 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <ChessKnight size={22} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold">Chess.com ratings</h3>
                <span className="text-sm text-brand">sahil279</span>
              </div>
              <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-brand" size={20} aria-hidden="true" />
            </div>
            {loading ? (
              <p className="mt-5 border-t border-white/10 pt-4 text-sm text-neutral-400" role="status">Loading ratings…</p>
            ) : stats ? (
              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                {chessFormats.map(({ label, key }) => (
                  <div key={key}>
                    <dt className="text-sm text-neutral-400">{label}</dt>
                    <dd className="mt-1 text-xl font-semibold tabular-nums sm:text-2xl">{stats[key]?.last?.rating ?? "—"}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-5 border-t border-white/10 pt-4 text-sm text-neutral-400">Ratings are temporarily unavailable. View them on Chess.com.</p>
            )}
          </a>
        </div>
        <div className="flex flex-col gap-3 md:row-span-2 md:grid md:grid-rows-subgrid">
          <p className="text-lg leading-relaxed">I also explored South India on a bike trip and shared some of the journey on Instagram.</p>
          <a
            href="https://www.instagram.com/stories/highlights/18036488825669109/"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-1 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6"
          >
            <span className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Bike size={22} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 text-lg font-semibold">South India bike trip</span>
              <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-brand" size={20} aria-hidden="true" />
            </span>
            <span className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-neutral-300">A collection of moments from the road, captured on two wheels.<br />See the journey on Instagram.</span>
          </a>
        </div>
      </div>
    </Section>
  );
};
