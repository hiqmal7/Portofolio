import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <section className="flex flex-col justify-center px-6 py-10 sm:py-14">
      <h1 className="text-4xl tracking-tight sm:text-[2.6rem]">
        Hi, I&apos;m {profile.name}
        <span className="text-accent">.</span>
      </h1>
      <p className="mt-2 font-medium">{profile.bio}</p>
      <p className="mt-3 mb-6 max-w-sm text-sm leading-relaxed text-muted">
        {profile.summary}
      </p>
      <SocialLinks />
    </section>
  );
}