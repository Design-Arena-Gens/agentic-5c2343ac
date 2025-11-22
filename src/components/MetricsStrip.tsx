const metrics = [
  { label: "خريج سعيد", value: "12K+" },
  { label: "جلسة مباشرة شهرياً", value: "280" },
  { label: "رضا الطلاب بعد 30 يوم", value: "97%" },
  { label: "محتوى فيديو أصلي", value: "180+" }
];

export default function MetricsStrip(): JSX.Element {
  return (
    <section className="border-y border-white/5 bg-slate-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 px-6 py-8 text-white md:justify-between">
        {metrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <div className="font-display text-3xl text-accent md:text-4xl">
              {metric.value}
            </div>
            <div className="mt-1 text-sm text-slate-300">{metric.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
