import { getDictionary, type Locale } from "@/lib/dictionaries";
import { Travel } from "@/components/Sections";

export default async function TravelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <Travel dict={dict} />
    </main>
  );
}
