import { getDictionary, type Locale } from "@/lib/dictionaries";
import { Dining } from "@/components/Sections";
import PromoExplorer from "@/components/PromoExplorer";

export default async function PromotionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <PromoExplorer dict={dict} />
      <Dining dict={dict} />
    </main>
  );
}
