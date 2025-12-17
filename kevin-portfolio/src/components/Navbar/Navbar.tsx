import Link from "next/link";

export default function Navbar() {
  return ( 
    <div className="container px-4 py-6 flex justify-center text-lg text-stone-100 font-bold border-2 border-stone-950 bg-sky-200">
      <nav className="flex gap-4">
            <Link href="" className="hover:underline border-r-2 pr-4">
              Home
            </Link>
            <Link href="#works" className="hover:underline border-r-2 pr-4">
              Works
            </Link>
            <Link href="#contacts" className="hover:underline">
              Contact
            </Link>
      </nav>
    </div>
  );
}
