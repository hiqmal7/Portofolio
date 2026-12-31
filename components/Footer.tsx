import { profile } from "@/data/profile";

const { links } = profile;

const items = [
  { label: "works", href: links.github },
  { label: "visual", href: links.shutterstock },
  { label: "contact", href: links.linkedin },
];

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-line px-6 py-4 text-xs text-muted">
      <nav aria-label="Footer" className="flex gap-4">
        {items.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>
      <p>
        © {profile.year} {profile.name}
      </p>
    </footer>
  );
}