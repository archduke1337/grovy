"use client";

import NextImage from "next/image";
import { motion } from "framer-motion";
import { Heart, Music, Play } from "lucide-react";

import { getHDThumbnail } from "@/app/lib/thumbnail";
import type { Song } from "@/app/types/song";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 30 },
  },
};

/**
 * A horizontally scrolling row of tracks.
 *
 * Scrolling is the layout, not the only way in: each card is a real button, so
 * keyboard and screen-reader users still reach every item in source order.
 * The container is focusable so it can be arrow-key scrolled.
 */
export function TrackShelf({
  title,
  subtitle,
  icon: Icon,
  accent = "text-sky-500 dark:text-sky-400",
  songs,
  onPlay,
  onFavorite,
  isFavorite,
}: {
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent?: string;
  songs: Song[];
  onPlay: (songs: Song[], index: number) => void;
  onFavorite: (song: Song) => void;
  isFavorite: (id: string) => boolean;
}) {
  if (songs.length === 0) return null;

  return (
    <motion.section variants={fadeUp} className="space-y-4 sm:space-y-5">
      <div className="flex items-end justify-between gap-4 px-0.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <Icon size={20} className={accent} />
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-white/40">{subtitle}</p>
          ) : null}
        </div>
      </div>

      {/* Negative margin lets cards bleed to the screen edge while the row
          scrolls, which reads as "more to the right" on small screens. */}
      <div
        className="-mx-3 sm:-mx-5 md:-mx-8 lg:-mx-12 px-3 sm:px-5 md:px-8 lg:px-12 overflow-x-auto custom-scrollbar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 rounded-2xl"
        tabIndex={0}
        role="group"
        aria-label={`${title}, scroll horizontally to see more`}
      >
        <ul className="flex gap-3 sm:gap-4 md:gap-5 pb-2">
          {songs.map((song, index) => {
            const coverSrc = song.cover ? getHDThumbnail(song.cover) || song.cover : null;
            const fav = isFavorite(song.id);

            return (
              <li key={`${song.id}-${index}`} className="w-36 sm:w-40 md:w-44 shrink-0">
                <div className="group relative">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onPlay(songs, index)}
                      aria-label={`Play ${song.title}${song.artist ? ` by ${song.artist}` : ""}`}
                      className="block w-full aspect-square rounded-2xl overflow-hidden bg-linear-to-br from-slate-300 to-slate-400 dark:from-white/8 dark:to-white/2 shadow-md group-hover:shadow-xl transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black cursor-pointer"
                    >
                      {coverSrc ? (
                        <NextImage
                          src={coverSrc}
                          alt=""
                          width={176}
                          height={176}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="w-full h-full flex items-center justify-center">
                          <Music size={32} className="text-gray-400 dark:text-white/20" aria-hidden="true" />
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300"
                      >
                        <span className="w-11 h-11 rounded-full bg-white/95 dark:bg-white/15 backdrop-blur-xl flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
                          <Play size={16} fill="currentColor" className="text-black dark:text-white ml-0.5" />
                        </span>
                      </span>
                    </button>

                    {/* Sibling, not nested: a button inside a button is invalid
                        HTML and unreachable by keyboard. */}
                    <button
                      type="button"
                      onClick={() => onFavorite(song)}
                      aria-label={fav ? `Remove ${song.title} from favourites` : `Add ${song.title} to favourites`}
                      aria-pressed={fav}
                      className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                        fav
                          ? "bg-black/45 text-pink-400 opacity-100"
                          : "bg-black/40 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                      }`}
                    >
                      <Heart size={14} fill={fav ? "currentColor" : "none"} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2.5 px-0.5 space-y-0.5">
                    <p className="text-[13px] sm:text-sm font-bold text-gray-900 dark:text-white truncate tracking-tight">
                      {song.title}
                    </p>
                    <p className="text-[11px] sm:text-xs font-semibold text-gray-400 dark:text-white/30 truncate">
                      {song.artist}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.section>
  );
}
