'use client';

import { motion } from 'framer-motion';

export default function PromoVideo(): JSX.Element {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-900">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(255,209,102,0.18),rgba(15,23,42,0)_55%)]" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-black"
      >
        <video
          className="h-full w-full object-cover"
          controls
          poster="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80"
          preload="metadata"
          playsInline
          loop
        >
          <source src="https://cdn.coverr.co/videos/coverr-students-working-together-1518365365935?download=1" type="video/mp4" />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
      </motion.div>
      <div className="relative flex items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 text-xs text-slate-200 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
            ▶
          </span>
          <div>
            <div className="font-semibold">English Mastery Official Trailer</div>
            <div className="text-[11px] text-slate-400">
              مدة الفيديو: 02:12 دقيقة
            </div>
          </div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white/80">
          حصري
        </span>
      </div>
    </div>
  );
}
