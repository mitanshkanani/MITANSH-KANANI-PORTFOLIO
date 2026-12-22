import { site, socials } from "@/content/site";
import { ContactForm } from "@/components/contact/contact-form";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="landing pt-36 pb-20 md:pt-56 md:pb-28">
      <div className="shell grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 id="contact-title" className="display text-[clamp(2.75rem,6.4vw,5.25rem)]">
            Let&apos;s build something together.
          </h2>
          <p className="lede mt-6 max-w-[36ch]">
            Have a project idea, want to collaborate, or just want to connect? Drop a message and I&apos;ll get back to you.
          </p>
          <p className="mt-8">I&apos;m open to opportunities. The fastest way to reach me is email.</p>
          <p className="mt-1">
            <a className="link text-[clamp(1.25rem,2.4vw,1.75rem)]" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a className="link inline-block py-1" href={href} target="_blank" rel="me noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
