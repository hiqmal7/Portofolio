import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Interests from "@/components/Interests";
import Profile from "@/components/Profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-3xl rounded-xl border border-line bg-card shadow-xl shadow-stone-900/10">
        <Header />
        <div className="grid md:grid-cols-[1fr_15rem]">
          <Profile />
          <Interests />
        </div>
        <Footer />
      </div>
    </main>
  );
}