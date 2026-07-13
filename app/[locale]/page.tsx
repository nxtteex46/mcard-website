import { getDictionary, type Locale } from "@/lib/dictionaries";
import Hero from "@/components/Hero";
import {
  Highlights,
  Privileges,
  Dining,
  Brands,
  AppShowcase,
  Membership,
  MPower,
  BankCards,
  Story,
  Join,
} from "@/components/Sections";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "th";
  const dict = getDictionary(locale);

  return (
    <main>
      <Hero dict={dict} />
      <Highlights dict={dict} />
      <Privileges dict={dict} />
      <Dining dict={dict} />
      <Brands dict={dict} />
      <Membership dict={dict} />
      <MPower dict={dict} />
      <BankCards dict={dict} />
      <AppShowcase dict={dict} />
      <Story dict={dict} />
      <Join dict={dict} />
    </main>
  );
}
