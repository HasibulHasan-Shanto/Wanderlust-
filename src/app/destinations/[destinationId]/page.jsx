
import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Clock,
    CalendarDays,
    Star,
    Trash2,
    CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import UpdateDestination from "@/components/UpdateDestination";
import DeleteDestination from "@/components/DeleteDestination";
import Book from "@/components/Book";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const DestinationDetailsPage = async ({ params }) => {
    const { destinationId } = await params;
    const jwtToken = await auth.api.getToken({
        headers: await headers()
    })
    const token = jwtToken?.token
    
    const res = await fetch(
        `https://wonderlust-drab.vercel.app/add-destinations/${destinationId}`, {
        headers: {
                authorization: `Bearer ${token}`,
        }
    }
    );
    const destination = await res.json();

    return (
        <main className="min-h-screen bg-white">
            <div className="mx-auto max-w-7xl px-5 py-8">

                {/* Top Actions */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <Button
                        variant="ghost"
                        nativeButton={false}
                        render={<Link href="/destinations" />}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Destinations
                    </Button>

                    <div className="flex gap-3">

                        <UpdateDestination destination={destination}></UpdateDestination>
                        <DeleteDestination destination={destination}></DeleteDestination>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative aspect-16/6 w-full overflow-hidden rounded-lg bg-zinc-100">
                    <Image
                        src={destination.imageUrl}
                        alt={destination.destinationName}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className="object-cover"
                    />
                </div>

                {/* Details Section */}
                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">

                    {/* Left Content */}
                    <div className="space-y-8 lg:col-span-2">

                        {/* Destination Heading */}
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500">
                                <MapPin className="h-4 w-4" />
                                {destination.country}
                                {destination.category && (
                                    <Badge variant="secondary" className="ml-2 capitalize">
                                        {destination.category}
                                    </Badge>
                                )}
                            </div>

                            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
                                {destination.destinationName}
                            </h1>

                            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                                {destination.rating && (
                                    <span className="flex items-center gap-1">
                                        <Star className="h-4 w-4 fill-green-600 text-green-600" />
                                        <strong>{destination.rating}</strong>
                                        {destination.reviews && (
                                            <span>({destination.reviews} reviews)</span>
                                        )}
                                    </span>
                                )}

                                <span className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    {destination.duration}
                                </span>
                            </div>
                        </div>

                        <Separator />

                        {/* Overview */}
                        <section>
                            <h2 className="mb-3 text-xl font-semibold">Overview</h2>
                            <p className="text-sm leading-7 text-zinc-600">
                                {destination.description}
                            </p>
                        </section>

                        {/* Highlights */}
                        {destination.highlights?.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-xl font-semibold">Highlights</h2>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    {destination.highlights.map((highlight, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2 text-sm text-zinc-600"
                                        >
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                                            {highlight}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Booking Card */}
                    <Book destination={destination} />
                </div>
            </div>
        </main>
    );
};

export default DestinationDetailsPage;
