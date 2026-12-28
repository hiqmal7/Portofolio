import Image from "next/image";
import { profile } from "@/data/profile";

export default function Profile() {
  return (
    <section>
      <Image
        src="/foto.jpg"
        alt={`Photo of ${profile.name}`}
        width={110}
        height={110}
        preload
        className="mb-8 size-28 rounded-lg border border-blue-500 object-cover"
      />
      <p className="mb-2 text-blue-400">{`// ${profile.role}`}</p>
      <h1 className="mb-4 text-3xl font-bold sm:text-5xl">
        Hi, I&apos;m <span className="text-blue-400">{profile.name}</span>
      </h1>
      <p className="mb-9 max-w-xl leading-8 text-slate-400">{profile.bio}</p>
    </section>
  );
}