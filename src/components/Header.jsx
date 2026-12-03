import Link from "next/link";
import { Globe, User } from "lucide-react";
import Head from "./Head";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/bookings" },
  { label: "Admin", href: "/admin" },
];



export default function Header() {
  return (

    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white p-4">
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">

        {/* 1. Left Navigation */}
        <nav className="hidden items-center gap-6 text-lg md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                link.active
                  ? "font-medium text-cyan-600"
                  : "text-zinc-800 transition-colors hover:text-cyan-600"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 2. Center Logo */}
        <Link
          href="/"
          className="flex items-center justify-center gap-1.5"
          aria-label="Wanderlast home"
        >
          <Globe className="size-7 text-cyan-600" aria-hidden="true" />
          <span className="text-3xl font-bold tracking-tight text-cyan-600">
            Wanderlast
          </span>
        </Link>

        {/* 3. Right Profile */}
        <div className="flex justify-end">
          <Head />
        </div>

      </div>
    </header>

  );
}
