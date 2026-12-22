import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-stop pb-8 text-[#1b2070]">
      <div className="shell flex flex-wrap justify-between gap-x-10 gap-y-1">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Set in Anek, drawn by Ek Type in Mumbai. Built with Next.js and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
