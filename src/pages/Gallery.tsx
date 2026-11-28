import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Video, X } from "lucide-react";

// Files live in public/gallery. To add more, drop new files in with the next
// number (photo-17.jpg, video-18.mp4, ...) and raise these counts.
const PHOTO_COUNT = 16;
const VIDEO_COUNT = 17;

const pad = (n: number) => String(n).padStart(2, "0");
const photos = Array.from({ length: PHOTO_COUNT }, (_, i) => `/gallery/photos/photo-${pad(i + 1)}.jpg`);
const videos = Array.from({ length: VIDEO_COUNT }, (_, i) => `/gallery/videos/video-${pad(i + 1)}.mp4`);

type Tab = "photos" | "videos";

const Gallery = () => {
  const [tab, setTab] = useState<Tab>("photos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, step]);

  const tabClass = (t: Tab) =>
    `inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition ${
      tab === t
        ? "bg-gradient-to-r from-purple-600 to-teal-500 text-white shadow-lg shadow-purple-900/40"
        : "text-white/70 hover:text-white"
    }`;

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-purple-700 blur-[120px]" />
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-teal-500 blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-500 blur-[160px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="text-center space-y-6 mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-[0.24em] text-purple-200">
            Gallery
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-300 via-teal-200 to-purple-100 bg-clip-text text-transparent drop-shadow-lg">
              Moments of the Mission
            </h1>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Photos and videos from Mission ShakthiSAT events, training and celebrations.
            </p>
          </div>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-purple-500 via-fuchsia-400 to-teal-400 rounded-full" />
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <button type="button" className={tabClass("photos")} onClick={() => setTab("photos")}>
              <ImageIcon size={16} aria-hidden="true" /> Photos ({photos.length})
            </button>
            <button type="button" className={tabClass("videos")} onClick={() => setTab("videos")}>
              <Video size={16} aria-hidden="true" /> Videos ({videos.length})
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_30px_100px_-45px_rgba(0,0,0,0.8)] p-4 sm:p-6">
          {tab === "photos" ? (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative mb-4 block w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 break-inside-avoid focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  aria-label={`Open photo ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`Mission ShakthiSAT photo ${i + 1}`}
                    loading="lazy"
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {videos.map((src, i) => (
                <div
                  key={src}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-black/60 aspect-video"
                >
                  <video
                    src={`${src}#t=0.1`}
                    controls
                    playsInline
                    preload="metadata"
                    controlsList="nodownload"
                    className="w-full h-full object-contain bg-black"
                    aria-label={`Mission ShakthiSAT video ${i + 1}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <img
              key={photos[openIndex]}
              src={photos[openIndex]}
              alt={`Mission ShakthiSAT photo ${openIndex + 1}`}
              className="max-h-[85vh] max-w-full rounded-2xl border border-white/10 shadow-2xl shadow-purple-900/40 object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 sm:p-3 text-white hover:bg-white/20 transition"
            >
              <ChevronRight size={24} />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
              {openIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
