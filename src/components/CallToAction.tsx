import Link from "next/link";

export default function CallToAction(): JSX.Element {
  return (
    <section
      id="cta"
      className="relative overflow-hidden py-24 text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_rgba(255,255,255,0.06),_rgba(15,23,42,0))]" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-end gap-6 rounded-3xl border border-white/10 bg-slate-900/80 px-8 py-12 text-right shadow-[0_20px_80px_-40px_rgba(59,130,246,0.8)] backdrop-blur-lg md:px-14">
        <span className="text-sm uppercase tracking-[0.35em] text-white/70">
          جاهز للخطوة القادمة؟
        </span>
        <h2 className="font-display text-3xl md:text-4xl">
          احجز مقعدك وشاهد الإعلان الكامل مع استشارة مجانية لاختيار المستوى.
        </h2>
        <p className="max-w-2xl text-base text-slate-200 md:text-lg">
          بعد مشاهدة الفيديو الدعائي وملء نموذج التسجيل، سيتواصل معك مستشار
          التعلم خلال 24 ساعة لتحديد الأهداف وتخصيص الجدول الأسبوعي.
        </p>
        <div className="flex flex-col items-end gap-3 text-sm text-slate-100 md:flex-row md:gap-4">
          <Link
            href="https://cal.com"
            target="_blank"
            className="rounded-full bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-dark"
          >
            احجز جلسة تعريفية الآن
          </Link>
          <Link
            href="https://englishmastery.com/brochure"
            target="_blank"
            className="rounded-full border border-white/20 px-6 py-3 font-medium text-white/80 transition hover:border-white/40"
          >
            تحميل دليل البرنامج
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-5 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            دعم مباشر عبر واتساب 7 أيام في الأسبوع
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            أماكن محدودة لكل دفعة لضمان جودة التجربة
          </div>
        </div>
      </div>
    </section>
  );
}
