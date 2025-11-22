'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import PromoVideo from './PromoVideo';

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' }
  })
};

export default function Hero(): JSX.Element {
  return (
    <section className="relative overflow-hidden pb-24 pt-20 text-white md:pb-32 md:pt-28">
      <div className="absolute inset-0 bg-hero-gradient opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(15,23,42,0)_0%,_rgba(15,23,42,1)_60%)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 lg:flex-row lg:items-center lg:gap-12">
        <motion.div
          initial="hidden"
          animate="visible"
          className="flex-1 space-y-6 text-right"
        >
          <motion.span
            variants={headingVariants}
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-widest text-white/80 backdrop-blur"
          >
            إعلان رسمي
            <span className="h-1 w-1 rounded-full bg-accent" />
            كورس English Mastery
          </motion.span>
          <motion.h1
            variants={headingVariants}
            custom={1}
            className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            أتقن الإنجليزية من أول 30 يوم مع تجربة تفاعلية تبقى معك للأبد.
          </motion.h1>
          <motion.p
            variants={headingVariants}
            custom={2}
            className="max-w-xl text-lg leading-relaxed text-slate-200 md:text-xl md:leading-relaxed"
          >
            الإعلان التعريفي يعرض لك رحلة الكورس، التكنولوجيا المستخدمة، ودعم
            المدربين العرب والأجانب الذين سيرافقونك خطوة بخطوة حتى تصل إلى
            الطلاقة بثقة.
          </motion.p>
          <motion.div
            variants={headingVariants}
            custom={3}
            className="flex flex-wrap items-center justify-end gap-3 text-sm font-medium"
          >
            <Link
              href="#cta"
              className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 transition hover:bg-primary-dark"
            >
              احجز مقعدك الآن
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition group-hover:bg-white/30">
                →
              </span>
            </Link>
            <Link
              href="#trailer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 transition hover:border-white/40"
            >
              شاهد الإعلان الكامل
            </Link>
          </motion.div>
          <motion.ul
            variants={headingVariants}
            custom={4}
            className="flex flex-wrap items-center justify-end gap-5 pt-4 text-sm text-slate-300"
          >
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              منهج معتمد من جامعة كامبريدج
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              جلسات مباشرة مع مدربين خبراء
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              ضمان استرجاع خلال 14 يوم
            </li>
          </motion.ul>
        </motion.div>
        <motion.div
          id="trailer"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
          className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_30px_80px_-40px_rgba(15,23,42,1)] backdrop-blur"
        >
          <PromoVideo />
        </motion.div>
      </div>
    </section>
  );
}
