import Image from "next/image";
import type { Project } from "@/content/projects";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-7 gap-y-2">
      {project.liveUrl && (
        <a className="link py-1" href={project.liveUrl} target="_blank" rel="noreferrer">
          {project.liveLabel}
        </a>
      )}
      {project.githubUrl && (
        <a className="link py-1" href={project.githubUrl} target="_blank" rel="noreferrer">
          Read the code
          <span className="sr-only"> for {project.title}</span>
        </a>
      )}
    </p>
  );
}

/** "Author, September to October 2026. Built with Python, LightGBM and Docker." */
export function ProjectCredit({ project, className = "text-soft" }: { project: Project; className?: string }) {
  const tools = new Intl.ListFormat("en-GB").format(project.technologies);
  return (
    <p className={className}>
      {project.role}, {project.timeframe}. Built with {tools}.
    </p>
  );
}

export function Highlights({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Shot({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;
  const image = <Image src={project.image.src} alt={project.image.alt} width={1264} height={790} sizes={sizes} className="shot" />;
  return project.liveUrl ? (
    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="block">
      {image}
    </a>
  ) : (
    image
  );
}
