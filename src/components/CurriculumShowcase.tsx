const modules = [
  {
    title: "الأساسيات الذكية",
    duration: "أسبوع 1-2",
    items: [
      "اختبار مستوى فوري مع خطة تعلم شخصية",
      "تصحيح نطق فردي باستخدام الذكاء الاصطناعي",
      "مهارات الاستماع الأساسية مع مواقف واقعية"
    ]
  },
  {
    title: "قوة المحادثة",
    duration: "أسبوع 3-4",
    items: [
      "جلسات محادثة مباشرة مع مدربين ناطقين بالإنجليزية",
      "تطبيقات عملية للوظائف، السفر، والدراسة",
      "تمارين بناء الثقة بالنفس والتحدث بطلاقة"
    ]
  },
  {
    title: "الطلاقة المهنية",
    duration: "أسبوع 5-8",
    items: [
      "مشاريع عمل جماعية ومراجعة من الخبراء",
      "صياغة بريد إلكتروني وعروض تقديمية مؤثرة",
      "اختبار نهائي مع شهادة رقمية معتمدة"
    ]
  }
];

export default function CurriculumShowcase(): JSX.Element {
  return (
    <section className="relative bg-slate-950 py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 lg:flex-row lg:items-start">
        <div className="flex-1 text-right text-white">
          <span className="text-sm uppercase tracking-[0.35em] text-primary/70">
            محتوى الكورس
          </span>
          <h2 className="mt-4 font-display text-3xl text-white md:text-4xl">
            خطة دراسية واضحة تُعرض بالتفصيل داخل الإعلان.
          </h2>
          <p className="mt-4 max-w-xl text-base text-slate-300 md:text-lg">
            خلال دقيقة واحدة من الفيديو، ستتعرف على هيكل الكورس، الأنشطة
            اليومية، والتقويم الأسبوعي لتتخيل رحلتك منذ اليوم الأول وحتى
            التخرج.
          </p>
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm leading-relaxed text-slate-200">
            ✨{" "}
            <span className="font-semibold text-white">
              لقطات حقيقية من كواليس التصوير
            </span>{" "}
            توضح التزام فريق الإنتاج بتقديم صورة صادقة للرحلة، مع قصص نجاح
            لخريجين انتقلوا لوظائف دولية بعد إنهاء الكورس.
          </div>
        </div>
        <div className="flex-1 space-y-6">
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 text-right text-white shadow-[0_20px_60px_-40px_rgba(59,130,246,0.6)]"
            >
              <div className="flex items-center justify-between text-sm text-primary/60">
                <span>{module.duration}</span>
                <span className="rounded-full border border-primary/30 px-3 py-1 text-[11px] uppercase tracking-widest text-primary/80">
                  مرحلة
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl text-white">
                {module.title}
              </h3>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-200">
                {module.items.map((item) => (
                  <li key={item} className="flex items-start justify-end gap-3">
                    <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
