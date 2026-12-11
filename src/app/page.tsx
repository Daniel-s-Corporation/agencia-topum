import { SectionNav } from "@/components/section-nav";
import { IntroProvider } from "@/components/intro";
import { BuildTogether } from "@/components/sections/build-together";
import { Content } from "@/components/sections/content";
import { Essence } from "@/components/sections/essence";
import { Hero } from "@/components/sections/hero";
import { Presence } from "@/components/sections/presence";
import { Solutions } from "@/components/sections/solutions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <IntroProvider>
      <SiteHeader />
      <SectionNav />
      <main>
        <Hero />
        <Essence />
        <Content />
        <Presence />
        <Solutions />
        <BuildTogether />
      </main>
      <SiteFooter />
    </IntroProvider>
  );
}
