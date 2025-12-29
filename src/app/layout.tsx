import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "على الباب - خدمة توصيل محلية سريعة وآمنة",
  description: "خدمة توصيل محلية موثوقة تغطي جميع أحياء المدينة. نوصل مطاعم، صيدليات، سوبر ماركت، وأغراض شخصية بسرعة وأمان على مدار الساعة.",
  keywords: "توصيل, على الباب, خدمة توصيل, توصيل مطاعم, توصيل صيدليات, توصيل سوبر ماركت",
  authors: [{ name: "على الباب" }],
  openGraph: {
    title: "على الباب - خدمة توصيل محلية",
    description: "نوصل ليك أي حاجة داخل المدينة بسرعة وأمان",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
