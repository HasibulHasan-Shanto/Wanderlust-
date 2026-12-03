import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaImg from "@/assets/CTA.png";

export default function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={CtaImg}
          alt="Airplane flying over a tropical island and turquoise water"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 flex min-h-147.5 flex-col items-center px-6 pt-45 pb-10 text-center">
        <h2 className="max-w-4xl text-4xl leading-tight tracking-tight text-white sm:text-5xl">
          Ready To Start Your Journey?
        </h2>
        <p className="mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
          Join thousands of travelers who have discovered the world with us
        </p>
        <Link
          href="/destinations"
          className="group mt-9 inline-flex items-center gap-3 rounded-md bg-white px-7 py-4 text-sm font-semibold tracking-wider text-zinc-900 uppercase transition-colors hover:bg-zinc-100"
        >
          Book Your Trip Today
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
