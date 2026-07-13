import { getDictionary, type Locale } from "@/lib/dictionaries";
import { Membership, MPower, BankCards, Join } from "@/components/Sections";

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main className="subpage">
      <Membership dict={dict} />
      <MPower dict={dict} />
      <BankCards dict={dict} />
      <Join dict={dict} />
    </main>
  );
}
