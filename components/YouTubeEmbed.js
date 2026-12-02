'use client'
import { useState } from 'react'

/**
 * A YouTube video that costs nothing until it is played: the page shows the
 * video's thumbnail and a play button, and only loads YouTube's player (on the
 * privacy-enhanced youtube-nocookie.com domain) when the visitor clicks it.
 *
 * <YouTubeEmbed id="VIDEO_ID" title="What the video is about" />
 * start: optional start time in seconds.
 */
export default function YouTubeEmbed({ id, title, start }) {
  const [playing, setPlaying] = useState(false)
  const params = new URLSearchParams({ autoplay: '1', rel: '0', ...(start ? { start: String(start) } : {}) })

  return (
    <figure className="yt-embed">
      <div className="yt-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className="yt-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            {/* YouTube's thumbnail; hqdefault exists for every video */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" decoding="async" />
            <svg className="yt-play" viewBox="0 0 68 48" aria-hidden="true" focusable="false">
              <path className="yt-play-bg" d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3S12.8.3 7.5 1.7a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3Z" />
              <path className="yt-play-arrow" d="M45 24 27 14v20Z" />
            </svg>
          </button>
        )}
      </div>
      <figcaption>
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </figcaption>
    </figure>
  )
}
