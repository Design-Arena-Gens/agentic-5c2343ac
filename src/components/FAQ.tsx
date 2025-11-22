const faqs = [
  {
    question: "هل الفيديو الدعائي يشرح تفاصيل الأسعار وخطط الدفع؟",
    answer:
      "نعم، خصصنا مقطعاً في منتصف الإعلان لشرح خطط الدفع الأقساطية، العروض المحدودة، وآلية الضمان لمدة 14 يوماً بدون مخاطر."
  },
  {
    question: "هل أحتاج مستوى معين للانضمام للكورس؟",
    answer:
      "الإعلان يظهر طريقة التقييم الذكي الذي يجريه الكورس في أول دقيقة لتحديد مستواك وإنشاء مسار مخصص، لذلك لا تحتاج سوى حماس للتعلم."
  },
  {
    question: "كم تستغرق مشاهدة الإعلان الرسمي؟",
    answer:
      "مدة الفيديو 2:12 دقيقة فقط، يمكنك مشاهدته بالكامل على الصفحة مع إمكانية تحميل نسخة عالية الدقة للعرض على فريقك أو عائلتك."
  },
  {
    question: "هل هناك محتوى مجاني قبل الاشتراك؟",
    answer:
      "نعم، نقدم ثلاث ورشات مباشرة مجانية. الإعلان يستعرض لقطات من هذه الورش لتعرف شكل الجلسات ومستوى التفاعل."
  }
];

export default function FAQ(): JSX.Element {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-4xl space-y-10 px-6 text-right text-white">
        <div className="space-y-3">
          <span className="text-sm uppercase tracking-[0.35em] text-primary/70">
            أسئلة متكررة
          </span>
          <h2 className="font-display text-3xl">ماذا ستعرف بعد مشاهدة الإعلان؟</h2>
          <p className="text-base text-slate-300">
            أجبنا عن أكثر الأسئلة التي نتلقاها من المتعلمين الجدد لتكون مستعداً
            قبل بدء رحلتك مع English Mastery.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-primary/40"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-slate-300 transition group-open:bg-primary group-open:text-white">
                    المزيد
                  </span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
