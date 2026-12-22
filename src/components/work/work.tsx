import { cnn, creditRisk, goco, moneyOverflow, smallerProjects } from "@/content/projects";
import { Sentence } from "@/components/full-stop";
import { DefaultRates } from "@/components/work/default-rates";
import { Matchmaking } from "@/components/work/matchmaking";
import { Highlights, ProjectCredit, ProjectLinks, Shot } from "@/components/work/project-parts";
import { ShapeNet } from "@/components/work/shape-net";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="shell pb-20 md:pb-28">
        <Sentence id="work-title">Work I&apos;d put my name on first</Sentence>
        <p className="mt-5 max-w-[60ch]">
          A programming language and its compiler, a desktop IDE, AI platforms, and machine learning implemented from first
          principles. These are the projects behind that work.
        </p>
      </div>

      {/* GOCO: the matchmaking search, widening */}
      <article className="shell pb-28 md:pb-40">
        <h3 className="display project-title">{goco.title}</h3>
        <p className="lede mt-4 max-w-[34ch]">{goco.tagline}</p>
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="space-y-6">
            <p>{goco.description}</p>
            <ProjectLinks project={goco} />
            <ProjectCredit project={goco} />
          </div>
          <Matchmaking />
        </div>
        <Highlights items={goco.highlights} className="mt-14 gap-x-20 md:columns-2 [&>li]:break-inside-avoid" />
      </article>

      {/* Credit risk: what the model changed, counted in loans */}
      <article className="shell pb-28 md:pb-40">
        <h3 className="display project-title max-w-[14ch]">{creditRisk.title}</h3>
        <p className="lede mt-5 max-w-[44ch]">{creditRisk.tagline}</p>
        <DefaultRates />
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <Shot project={creditRisk} sizes="(min-width: 1024px) 44rem, 100vw" />
            <p className="mt-3 text-soft">It&apos;s on free hosting, so the first visit can take about a minute to wake up.</p>
          </div>
          <div className="space-y-6">
            <p>{creditRisk.description}</p>
            <ProjectLinks project={creditRisk} />
            <ProjectCredit project={creditRisk} />
          </div>
        </div>
        <Highlights items={creditRisk.highlights} className="mt-14 gap-x-20 md:columns-2 [&>li]:break-inside-avoid" />
      </article>

      {/* CNN: draw on it */}
      <article className="bg-panel py-20 text-white [--ink:#fff] [--page:#1b2070] md:py-28">
        <div className="shell">
          <h3 className="display project-title max-w-[11ch]">{cnn.title}</h3>
          <p className="lede mt-5 max-w-[42ch]">{cnn.tagline}</p>
          <ShapeNet />
          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-6">
              <p>{cnn.description}</p>
              <ProjectLinks project={cnn} />
              <ProjectCredit project={cnn} className="text-[#b9bdf0]" />
            </div>
            <Highlights items={cnn.highlights} />
          </div>
        </div>
      </article>

      {/* MoneyOverflow: the site speaks for itself */}
      <article className="shell py-28 md:py-40">
        <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-24">
            <Shot project={moneyOverflow} sizes="(min-width: 1024px) 46rem, 100vw" />
          </div>
          <div className="space-y-6">
            <h3 className="display title">{moneyOverflow.title}</h3>
            <p className="lede">{moneyOverflow.tagline}</p>
            <p>{moneyOverflow.description}</p>
            <ProjectLinks project={moneyOverflow} />
            <Highlights items={moneyOverflow.highlights} />
            <ProjectCredit project={moneyOverflow} />
          </div>
        </div>
      </article>

      <div className="shell pb-28 md:pb-40">
        <Sentence className="title max-w-[16ch]" as="h3">
          More systems, tools and experiments
        </Sentence>
        <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-12">
          {smallerProjects.map((project) => (
            <article key={project.slug} className="space-y-4">
              <Shot project={project} sizes="(min-width: 768px) 38rem, 100vw" />
              <h4 className="display pt-3 text-3xl">{project.title}</h4>
              <p className="text-xl leading-snug font-medium">{project.tagline}</p>
              <p>{project.description}</p>
              <ProjectLinks project={project} />
              <ProjectCredit project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
