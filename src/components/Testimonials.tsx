const testimonials = [
  {
    name: "سارة البلوشي",
    role: "مديرة مشاريع في دبي",
    quote:
      "الإعلان شدني من أول مشاهدة لأنه صادق ويعرض اللحظات الحقيقية داخل الصف. بعد التحاقي بالكورس لاحظت أن التجربة مطابقة لما ظهر تماماً.",
    avatar:
      "https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "محمد عبد القادر",
    role: "مطور برمجيات في الرياض",
    quote:
      "التركيز على المحادثة والتغذية الراجعة بالذكاء الاصطناعي ساعدني على التحضير لمقابلات العمل العالمية. الإعلان كان بوابتي الأولى لاكتشاف البرنامج.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "لين الحاج",
    role: "طالبة دراسات عليا في لندن",
    quote:
      "فيديو الإعلان نقل إحساس الحماس للمجتمع الداخلي، وهذا ما وجدته فعلاً. الأنشطة اليومية وتحديات التحدث صنعت فرقاً هائلاً في ثقتي.",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80"
  }
];

export default function Testimonials(): JSX.Element {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(63,117,255,0.15),_rgba(15,23,42,0)_60%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-right text-white">
          <span className="text-sm uppercase tracking-[0.35em] text-primary/70">
            آراء خريجين
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">
            الإعلان يحكي قصصهم، وهنا نشارك نتائجهم.
          </h2>
          <p className="mt-3 max-w-3xl text-base text-slate-300 md:text-lg">
            قمنا بتوثيق رحلة ثلاثة من خريجينا داخل الإعلان لنعكس التحول الحقيقي
            الذي عاشوه خلال ثمانية أسابيع من التدريب المكثف.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_-40px_rgba(148,163,184,0.6)] backdrop-blur"
            >
              <blockquote className="text-sm leading-relaxed text-slate-200">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-end gap-4 text-right">
                <div>
                  <div className="text-base font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-slate-400">
                    {testimonial.role}
                  </div>
                </div>
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full border-2 border-white/40 object-cover"
                />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
