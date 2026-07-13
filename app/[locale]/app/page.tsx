import { getDictionary, type Locale } from "@/lib/dictionaries";
import { AppShowcase } from "@/components/Sections";

export default async function AppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <AppShowcase dict={dict} />
    </main>
  );
}
