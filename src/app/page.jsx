import Image from "next/image";
import Navbar from "./components/dashboard/Navbar";

export default function Home() {
  return (
    <div>
      <header header >
        <Navbar />
      </header >
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <h1>Doctor managment </h1>

      </main>
    </div>
  );
}
