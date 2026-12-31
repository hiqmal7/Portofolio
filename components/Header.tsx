import { profile } from "@/data/profile";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 text-xs">
      <p className="flex items-center gap-2 rounded-full border border-line px-3 py-1">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        {profile.location} · {profile.status}
      </p>
      <p className="font-mono uppercase text-muted">
        {profile.name} / Portfolio {profile.version}
      </p>
    </header>
  );
}