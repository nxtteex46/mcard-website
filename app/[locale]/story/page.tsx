import { getDictionary, type Locale } from "@/lib/dictionaries";
import { Story, Dining } from "@/components/Sections";

export default async function StoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <Story dict={dict} />
      <Dining dict={dict} />
    </main>
  );
}
