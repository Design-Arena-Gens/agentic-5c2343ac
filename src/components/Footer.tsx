import Link from "next/link";

export default function Footer(): JSX.Element {
  const links = [
    { title: "عن البرنامج", href: "#" },
    { title: "سياسة الخصوصية", href: "#" },
    { title: "الشروط والأحكام", href: "#" },
    { title: "تواصل معنا", href: "#" }
  ];

  return (
    <footer className="border-t border-white/5 bg-slate-950 py-10 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-right">
        <div className="space-y-2">
          <div className="font-display text-lg text-white">English Mastery</div>
          <p>رحلتك إلى الطلاقة تبدأ من هنا.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {links.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.title}
            </Link>
          ))}
        </div>
        <div>© {new Date().getFullYear()} English Mastery. جميع الحقوق محفوظة.</div>
      </div>
    </footer>
  );
}
