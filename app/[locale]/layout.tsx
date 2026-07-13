import type { Metadata } from "next";
import { getDictionary, locales, type Locale } from "@/lib/dictionaries";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "../globals.css";

export const metadata: Metadata = {
  title: "M Card — Every Lifestyle Is a Privilege",
  description:
    "M Card by The Mall Group — discounts, promotions, M Point rewards and privileges from leading brands nationwide and worldwide.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);
  return (
    <html lang={locale}>
      <body>
        <SmoothScroll>
          <Nav dict={dict} locale={locale} />
          {children}
          <Footer dict={dict} locale={locale} />
        </SmoothScroll>
      </body>
    </html>
  );
}
