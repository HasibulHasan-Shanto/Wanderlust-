
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Star } from "lucide-react";


import Sort from "@/components/Sort";



export default async function DestinationsPage() {

  const res = await fetch('https://wonderlust-drab.vercel.app/add-destinations')
  const destinations = await res.json()
  console.log(destinations);

  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Explore Destinations
          </h1>

          <p className="mt-3 text-base text-zinc-500">
            Handpicked places around the world, ready for your next adventure:{" "}
            {destinations.length}
          </p>
        </div>
      </section>
      <Sort destinations={destinations}></Sort>


    </>
  );
}