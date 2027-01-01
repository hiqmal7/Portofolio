import { profile } from "@/data/profile";

const { links } = profile;

const menu = [
  { label: "code", href: links.github },
  { label: "photo", href: links.shutterstock },
  { label: "film", href: links.letterboxd },
];

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4 text-sm sm:px-10">
      <p className="font-mono font-bold text-accent">
        &gt;_ {profile.name.toLowerCase()}
      </p>
      <nav aria-label="Main" className="flex gap-6 text-muted">
        {menu.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}