import { education, skills } from "@/content/education";
import { Sentence } from "@/components/full-stop";

const list = new Intl.ListFormat("en-GB");

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="shell pb-24 md:pb-36">
      <Sentence id="education-title">Academic foundation</Sentence>
      <div className="mt-12 grid gap-x-20 gap-y-16 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <p className="text-2xl leading-snug font-semibold [font-stretch:115%]">{education.institution}</p>
          <p className="mt-3">{education.degree}</p>
          <p className="text-soft">{education.period}</p>
          <p className="mt-8 flex items-baseline gap-3">
            <span className="display text-6xl">{education.cgpa}</span> CGPA out of 10
          </p>
          <p className="mt-6 max-w-[40ch]">Coursework in {list.format(education.coursework).toLowerCase()}.</p>
        </div>
        <div>
          <h3 className="sr-only">Technical skills</h3>
          <dl className="space-y-6">
            {skills.map(({ category, items }) => (
              <div key={category} className="grid gap-x-8 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{category}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
