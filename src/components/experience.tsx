import { experiences } from "@/content/experience";
import { Sentence } from "@/components/full-stop";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-wash py-24 md:py-32">
      <div className="shell">
        <Sentence id="experience-title">Where I&apos;ve built things</Sentence>
        <div className="mt-14 space-y-20">
          {experiences.map((job) => (
            <article key={job.company} className="grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-20">
              <header>
                <h3 className="display text-3xl">{job.company}</h3>
                <p className="mt-2 text-xl leading-snug font-medium">{job.role}</p>
                <p className="mt-1 text-soft">{job.period}</p>
              </header>
              <div className="max-w-[68ch] space-y-5">
                <p className="text-xl leading-snug font-medium">{job.description}</p>
                <ul className="space-y-4">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="text-soft">{new Intl.ListFormat("en-GB").format(job.technologies)}.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
