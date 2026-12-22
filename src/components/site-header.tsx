"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
          else setCurrent((id) => (id === entry.target.id ? "" : id));
        }
      },
      // A thin band a third of the way down: whichever section crosses it is current.
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const { id } of nav) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = nav.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        aria-current={current === id ? "true" : undefined}
        onClick={() => setOpen(false)}
        className="inline-block py-2 hover:underline hover:decoration-stop hover:decoration-[0.16em] hover:underline-offset-[0.22em]"
      >
        {label}
        <span className={`full-stop ${current === id ? "" : "opacity-0"}`} aria-hidden />
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-10 bg-page">
      <div className="shell flex min-h-16 items-center justify-between gap-6">
        <a href="#top" className="py-2 font-bold [font-stretch:115%]" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <div className="flex items-center gap-2 md:gap-7">
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex gap-6 text-[1.0625rem]">{links}</ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            className="min-h-11 pl-2 font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Sections" hidden={!open} className="shell absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-auto bg-page pt-4 pb-8 md:hidden">
        <ul className="display space-y-1 text-4xl">{links}</ul>
      </nav>
    </header>
  );
}
