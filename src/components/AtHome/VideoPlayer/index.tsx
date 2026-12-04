'use client';

import { useState } from 'react';

export interface AtHomeVideo {
  embedUrl: string;
  thumbnail: string | null;
  title: string;
  description: string | null;
}

/** One YouTube player plus a playlist; only the selected video's iframe is loaded. */
export function VideoPlayer({ videos, listTitle }: { videos: AtHomeVideo[]; listTitle: string | null }) {
  const [current, setCurrent] = useState(0);
  if (videos.length === 0) return null;
  const video = videos[current] ?? videos[0];

  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-2">
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-900">
          <iframe
            key={video.embedUrl}
            className="h-full w-full"
            src={video.embedUrl}
            title={video.title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="text-base font-bold text-black dark:text-white">{video.title}</p>
        {video.description && <p className="text-sm text-gray-600 dark:text-gray-300">{video.description}</p>}
      </div>

      {videos.length > 1 && (
        <div className="flex max-h-[460px] flex-[1_1_260px] flex-col gap-2 overflow-y-auto">
          {listTitle && (
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              {listTitle} ({videos.length})
            </p>
          )}
          {videos.map((v, i) => (
            <button
              key={v.embedUrl}
              type="button"
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
              className={`flex items-center gap-3 rounded-xl p-2 text-left transition ${
                i === current
                  ? 'border-2 border-blue-900 bg-blue-50 dark:border-blue-500 dark:bg-blue-900/30'
                  : 'border border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800'
              }`}
            >
              <span className="relative aspect-video w-28 flex-none overflow-hidden rounded-lg bg-slate-800">
                {v.thumbnail && <img src={v.thumbnail} alt="" className="h-full w-full object-cover" loading="lazy" />}
                <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-6 w-6 text-white drop-shadow" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="text-sm font-semibold leading-snug text-black dark:text-white">{v.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
