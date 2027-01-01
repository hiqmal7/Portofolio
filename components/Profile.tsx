import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <header>
      <div className="animate-enter mb-9 flex size-28 items-center justify-center rounded-[28px] border-2 border-white/10 bg-white/5 text-accent shadow-2xl">
        <svg
          aria-hidden
          viewBox="0 0 64 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-16"
        >
          <path d="M5 5l22 20L5 45M35 43h24" />
        </svg>
      </div>
      <h1 className="animate-enter text-4xl font-bold [animation-delay:200ms] sm:text-5xl">
        Hi, I&apos;m <span className="font-mono text-accent">{profile.name}</span>
      </h1>
      <p className="animate-enter mt-5 mb-10 max-w-xl text-lg leading-relaxed text-muted [animation-delay:400ms]">
        {profile.bio}
      </p>
    </header>
  );
}