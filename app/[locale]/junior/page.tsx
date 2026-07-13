import { getDictionary, type Locale } from "@/lib/dictionaries";
import { Junior } from "@/components/Sections";

export default async function JuniorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <Junior dict={dict} />
    </main>
  );
}
