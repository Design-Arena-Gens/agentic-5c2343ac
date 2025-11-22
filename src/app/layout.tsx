import "@/app/globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import type { Metadata } from "next";
import { clsx } from "clsx";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "English Mastery | الإعلان الرسمي",
  description:
    "تعلم اللغة الإنجليزية بثقة مع كورس English Mastery المتكامل. شاهد الإعلان الرسمي واكتشف التجربة التفاعلية.",
  openGraph: {
    title: "English Mastery | الإعلان الرسمي",
    description:
      "كورس تعلم الإنجليزية الأكثر تفاعلية مع محتوى مصمم لمتعلمين الشرق الأوسط.",
    url: "https://agentic-5c2343ac.vercel.app",
    siteName: "English Mastery",
    locale: "ar_AR",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "English Mastery Course Promo"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "English Mastery | الإعلان الرسمي",
    description:
      "انطلق في رحلتك لتعلم الإنجليزية مع أفضل المدربين والتقنيات الحديثة."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="ar" dir="rtl" className={clsx(inter.variable, playfair.variable)}>
      <body className="bg-slate-950 text-slate-100 antialiased">
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-XXXXXXX');
            `
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
            height="0"
            width="0"
            className="hidden"
            title="GTM"
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
