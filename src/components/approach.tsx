import { interests, traits } from "@/content/site";
import { Sentence } from "@/components/full-stop";

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="shell py-24 md:py-36">
      <Sentence id="approach-title">How I work</Sentence>
      <dl className="mt-14 space-y-9">
        {traits.map(({ title, body }) => (
          <div key={title} className="grid gap-x-20 gap-y-1 lg:grid-cols-[1fr_1.35fr]">
            <dt className="text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-semibold [font-stretch:115%]">{title}</dt>
            <dd className="max-w-[60ch] lg:pt-1">{body}</dd>
          </div>
        ))}
      </dl>
      <Sentence as="h3" className="title mt-28 md:mt-36">
        Where I go deep
      </Sentence>
      <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-20">
        {interests.map(({ title, body }) => (
          <div key={title}>
            <h4 className="text-2xl font-semibold [font-stretch:115%]">{title}</h4>
            <p className="mt-3 max-w-[60ch]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
