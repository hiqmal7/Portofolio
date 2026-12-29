import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <header>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        Hi, I&apos;m {profile.name}
        <span className="text-orange-600">.</span>
      </h1>
      <p className="mt-4 mb-8 text-lg text-neutral-600">{profile.bio}</p>
    </header>
  );
}