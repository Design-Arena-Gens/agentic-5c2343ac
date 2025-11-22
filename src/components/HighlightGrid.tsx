const highlights = [
  {
    title: "تقنية النطق بالذكاء الاصطناعي",
    description:
      "منصة تدريبية تقيّم نطقك فورياً وتعطيك ملاحظات دقيقة لتصحيح المخارج ونبرة الصوت.",
    icon: "🗣️"
  },
  {
    title: "جلسات مباشرة تفاعلية",
    description:
      "لقاءات أسبوعية مع مدربين معتمدين من بريطانيا والولايات المتحدة مع دعم بالعربية عند الحاجة.",
    icon: "🎥"
  },
  {
    title: "مسارات متدرجة للمستويات",
    description:
      "محتوى مصمم خصيصاً للناطقين بالعربية مع تركيز على المحادثة الواقعية وحالات العمل.",
    icon: "📚"
  },
  {
    title: "مجتمع متعلمين نشط",
    description:
      "تحديات يومية، مجموعات دردشة، ومسابقات تحفزك على الاستمرار وتحسن مهاراتك بسرعة.",
    icon: "🤝"
  }
];

export default function HighlightGrid(): JSX.Element {
  return (
    <section className="relative bg-slate-950 py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl space-y-10 px-6 text-right">
        <div className="flex flex-col items-end gap-4 text-white">
          <span className="text-sm uppercase tracking-[0.35em] text-primary/70">
            لماذا English Mastery؟
          </span>
          <h2 className="font-display text-3xl text-white md:text-4xl">
            إعلان يسلط الضوء على التجربة الكاملة للكورس.
          </h2>
          <p className="max-w-3xl text-base text-slate-300 md:text-lg">
            تم تصوير الإعلان بسبع دول ليعكس تنوع الطلاب والقصص الملهمة لخريجي
            البرنامج، مع إبراز التفاصيل التي تمنحك ثقة كاملة قبل الانضمام.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 transition hover:border-primary/60 hover:bg-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 opacity-0 transition group-hover:opacity-100" />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl">
                  {item.icon}
                </span>
                <h3 className="font-display text-2xl text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
