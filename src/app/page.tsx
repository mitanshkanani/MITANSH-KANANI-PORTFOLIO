import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/hero/hero";
import { Work } from "@/components/work/work";
import { Experience } from "@/components/experience";
import { Approach } from "@/components/approach";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact/contact";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Approach />
        <Education />
      </main>
      <Contact />
      <SiteFooter />
    </>
  );
}
