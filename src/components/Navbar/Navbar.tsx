import Link from "next/link";
import { robloxFont } from "@/src/app/fonts";

export default function Navbar() {
  return (
    <div id="navbar" className="container">
      <Link
        href="#main"
        className="bg-[url('/images/header.jpg')] h-30 w-full border-t-3 border-r-3 border-l-3 border-dashed border-stone-400 flex items-center justify-center"
      >
        <div
          className={`${robloxFont.className} bg-linear-to-tl from-white to-orange-300 bg-clip-text lg:text-8xl md:text-6xl text-5xl font-extrabold text-transparent drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]`}
        >
          Kevin Hin
        </div>
      </Link>
      <div className="container py-2 px-4 lg:text-lg text-md text-stone-100 font-bold border-3 border-dashed border-stone-400 bg-orange-300">
        <nav className="flex flex-wrap gap-4 justify-center">
          <Link href="#main" className="hover:underline border-r-3 pr-4">
            My PORTFOLIO
          </Link>
          <Link href="#experiences" className="hover:underline border-r-3 pr-4">
            Experiences
          </Link>
          <Link href="#techStack" className="hover:underline border-r-3 pr-4">
            Tech Stack
          </Link>
          <Link href="#projects" className="hover:underline border-r-3 pr-4">
            Projects
          </Link>
          <Link href="#contacts" className="hover:underline">
            Contacts
          </Link>
        </nav>
      </div>
    </div>
  );
}
