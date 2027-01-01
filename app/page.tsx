import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Profile from "@/components/Profile";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-[850px] flex-1 flex-col justify-center px-6 py-12 sm:px-10">
        <Profile />
        <SocialLinks />
      </main>
      <Footer />
    </div>
  );
}