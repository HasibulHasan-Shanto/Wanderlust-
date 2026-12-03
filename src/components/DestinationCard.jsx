// 'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, CalendarDays } from "lucide-react";

const DestinationCard = ({ destination }) => {
    // const handleBook = (_id) => {
    //     console.log('booking done', _id);
    // }
    return (
        <article className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg">

            {/* Destination Details */}
            <Link
                href={`/destinations/${destination._id}`}
                className="block"
            >
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                        src={destination.imageUrl}
                        alt={destination.destinationName}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    <span className="absolute bottom-3 left-3 rounded-md bg-white px-3 py-1 text-sm font-semibold text-zinc-900">
                        From ${destination.price}
                    </span>
                </div>

                {/* Content */}
                <div className="space-y-3 p-5">
                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                        <MapPin size={16} />
                        <span>{destination.country}</span>
                    </div>

                    <h2 className="text-xl font-semibold text-zinc-900">
                        {destination.destinationName}
                    </h2>

                    <p className="line-clamp-2 text-sm text-zinc-600">
                        {destination.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                        <span className="flex items-center gap-1">
                            <Clock size={15} />
                            {destination.duration}
                        </span>

                        <span className="flex items-center gap-1">
                            <CalendarDays size={15} />
                            {destination.departureDate}
                        </span>
                    </div>
                </div>
            </Link>

            {/* Book Now Button */}
            <div 
                // onClick={() => handleBook(destination._id)}
            className="px-5 pb-5">
                <Link
                    href={`/destinations/${destination._id}`}
                    className="block rounded-md bg-blue-600 px-4 py-2.5 text-center font-medium text-white transition hover:bg-blue-700"
                >
                    Book Now
                </Link>
            </div>

        </article>
    );
};

export default DestinationCard;