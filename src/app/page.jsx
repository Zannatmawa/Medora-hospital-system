import Image from "next/image";
import Navbar from "./components/dashboard/Navbar";
import HomeSection from "./components/ui/HomeSection";
export default function Home() {
  return (
    <div>
      <header>
        <Navbar />
      </header >
      <main className="flex min-h-screen w-full  flex-col items-center justify-between  bg-white dark:bg-black sm:items-start">
        <HomeSection />
      </main>
    </div>
  );
}
