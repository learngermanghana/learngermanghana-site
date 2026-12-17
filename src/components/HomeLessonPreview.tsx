"use client";

import { useState } from "react";

const VIDEO_ID = "GcGfa1R5c-A";
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const PREVIEW_URL = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&end=90&playsinline=1`;

export function HomeLessonPreview() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="school-lesson-preview" aria-label="Sample A1 German lesson">
      {playing ? (
        <iframe
          className="school-lesson-player"
          title="Falowen A1 German lesson preview"
          src={PREVIEW_URL}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          ref={(frame) => { frame?.focus({ preventScroll: true }); }}
        />
      ) : (
        <button type="button" className="school-lesson-play" onClick={() => setPlaying(true)}>
          <span className="school-lesson-icon" aria-hidden="true">▶</span>
          <span><strong>Watch a sample A1 lesson</strong><small>90-second preview from Falowen</small></span>
        </button>
      )}
      <a className="school-lesson-full" href={WATCH_URL} target="_blank" rel="noopener noreferrer">
        Full lesson on YouTube <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
