import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Bike, ChessKnight, MapPin } from "lucide-react";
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
    <Section title="About me" eyebrow="Outside work" id="about">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="w-full shrink-0 overflow-hidden rounded-2xl bg-neutral-950 sm:w-48">
          <Image
            src="/sahil-bike.jpg"
            alt="Sahil Singh"
            width={600}
            height={549}
            sizes="(min-width: 640px) 192px, calc(100vw - 32px)"
            className="block h-auto w-full bg-black contrast-105 saturate-75"
          />
        </div>
        <div className="max-w-2xl space-y-4">
          <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            A little more about life away from the screen.
          </p>
          <p className="text-base leading-relaxed opacity-75 sm:text-lg">
            I enjoy the focus of a good chess game, the challenge of a long ride, and the chance to discover somewhere new along the way.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <a
          href="https://www.chess.com/member/sahil279"
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-36 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6"
        >
          <div className="flex items-center gap-3">
            <ChessKnight className="shrink-0 text-brand" size={24} aria-hidden="true" />
            <h3 className="min-w-0 flex-1 text-lg font-semibold">My Chess.com ratings</h3>
            <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-brand" size={20} aria-hidden="true" />
          </div>
          <p className="mt-2 mb-5 text-sm leading-relaxed text-neutral-300">I enjoy the challenge of thinking a few moves ahead.</p>
          {loading ? (
            <p className="mt-auto border-t border-white/10 pt-4 text-sm text-neutral-400" role="status">Loading ratings…</p>
          ) : stats ? (
            <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
              {chessFormats.map(({ label, key }) => (
                <div key={key}>
                  <dt className="text-xs text-neutral-400">{label}</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums">{stats[key]?.last?.rating ?? "—"}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-auto border-t border-white/10 pt-4 text-sm text-neutral-400">Ratings are temporarily unavailable. View them on Chess.com.</p>
          )}
        </a>

        <a
          href="https://www.strava.com/activities/4750151941"
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-36 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6"
        >
          <div className="flex items-center gap-3">
            <Bike className="shrink-0 text-brand" size={24} aria-hidden="true" />
            <h3 className="min-w-0 flex-1 text-lg font-semibold">Cycling &amp; endurance</h3>
            <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-brand" size={20} aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">I enjoy long-distance cycling and have completed several endurance rides, including a 200 km ride.</p>
          <span className="mt-auto pt-4 text-sm font-medium text-brand">View the ride on Strava</span>
        </a>

        <a
          href="https://www.instagram.com/stories/highlights/18036488825669109/"
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-36 flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6"
        >
          <div className="flex items-center gap-3">
            <MapPin className="shrink-0 text-brand" size={24} aria-hidden="true" />
            <h3 className="min-w-0 flex-1 text-lg font-semibold">South India bike trip</h3>
            <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-brand" size={20} aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">I explored South India on a solo bike ride spanning over 4,500 km, discovering new places along the way.</p>
          <span className="mt-auto pt-4 text-sm font-medium text-brand">View the trip on Instagram</span>
        </a>
      </div>
    </Section>
  );
};
