import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-2 border-t border-white/10 px-6 py-4 text-xs text-muted sm:px-10">
      <p>
        © {profile.year} {profile.name}
      </p>
      <p>{profile.location}</p>
    </footer>
  );
}