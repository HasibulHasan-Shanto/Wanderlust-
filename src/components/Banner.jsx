import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import BannerImg from "@/assets/Banner.png";

const searchFields = [
  { name: "location", label: "Location", placeholder: "Address, City Or Zip" },
  { name: "dates", label: "Date/Duration", placeholder: "Anytime, 3 Days" },
  { name: "budget", label: "Budget", placeholder: "$0 - $3000" },
  { name: "people", label: "People", placeholder: "1-10" },
];

export default function Banner() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={BannerImg}
          alt="Aerial view of a coastline with turquoise water and forest"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 flex min-h-160 flex-col lg:min-h-[calc(100svh-5.5rem)]">
        {/* Hero content */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
          <h1 className="max-w-4xl text-5xl leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[5.25rem]">
            Discover Your
            <span className="block">Next Adventure</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
            Explore breathtaking destinations and create unforgettable memories
            with our curated travel experiences.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/destinations"
              className="group inline-flex items-center gap-2 rounded-md bg-cyan-500 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-cyan-600"
            >
              Explore Now
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center rounded-md bg-white/20 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-white/30"
            >
              View Destination
            </Link>
          </div>
        </div>

        {/* Search bar */}
        <form className="grid w-full grid-cols-1 border-t border-white/15 bg-black/65 lg:grid-cols-5">
          {searchFields.map((field, index) => (
            <div
              key={field.name}
              className={cn(
                "flex flex-col justify-center gap-1 px-5 py-3.5",
                index > 0 &&
                  "border-t border-white/15 lg:border-t-0 lg:border-l",
              )}
            >
              <label
                htmlFor={field.name}
                className="text-sm font-semibold text-white"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type="text"
                placeholder={field.placeholder}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/55"
              />
            </div>
          ))}
          <button
            type="submit"
            className="flex min-h-12 items-center justify-center bg-cyan-500 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-cyan-600 lg:border-l lg:border-white/15"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
