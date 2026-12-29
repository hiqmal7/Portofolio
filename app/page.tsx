import Decorations, {
  backgroundIcons,
  cardIcons,
} from "@/components/Decorations";
import Profile from "@/components/Profile";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-24">
      <Decorations icons={backgroundIcons} />
      <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-200 bg-white px-8 py-28 sm:px-14">
        <Decorations icons={cardIcons} />
        <div className="relative">
          <Profile />
          <SocialLinks />
        </div>
      </div>
    </main>
  );
}