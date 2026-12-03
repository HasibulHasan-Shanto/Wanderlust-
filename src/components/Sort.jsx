

'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import DestinationCard from '@/components/DestinationCard';

const categoryItems = {
    beach: 'Beach',
    adventure: 'Adventure',
    cultural: 'Cultural',
    city: 'City Break',
    luxury: 'Luxury',
    nature: 'Nature',
    wildlife: 'Wildlife',
    ski: 'Ski & Snow',
};

const Sort = ({ destinations = [] }) => {
    const [sortOrder, setSortOrder] = useState('');
    const [sortPriceOrder, setSortPriceOrder] = useState('');
    const [category, setCategory] = useState('all');

    // Category Filter
    const filteredDestinations = destinations.filter((destination) => {

        if (category === 'all') {
            return true;
        }

        return (
            destination.category?.trim().toLowerCase() ===
            category.toLowerCase()
        );
    });

    // Price & Name Sorting
    const sortedDestinations = [...filteredDestinations].sort((a, b) => {

        // Price: Low to High
        if (sortPriceOrder === 'low-high') {
            return Number(a.price) - Number(b.price);
        }

        // Price: High to Low
        if (sortPriceOrder === 'high-low') {
            return Number(b.price) - Number(a.price);
        }

        // Name: A to Z
        if (sortOrder === 'a-z') {
            return (a.destinationName || '').localeCompare(
                b.destinationName || ''
            );
        }

        // Name: Z to A
        if (sortOrder === 'z-a') {
            return (b.destinationName || '').localeCompare(
                a.destinationName || ''
            );
        }

        return 0;
    });

    return (
        <section className="mx-auto max-w-7xl px-5 py-8">

            <p className="mb-6 text-sm text-zinc-500">
                Find your perfect travel experience from our curated collection
            </p>

            {/* Filter Options */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0">

                {/* Category Filter */}
                <div className="relative">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="h-11 w-full appearance-none rounded-md border border-zinc-300 bg-white px-4 pr-10 text-xs uppercase tracking-wide text-zinc-600 outline-none transition focus:border-teal-500 sm:rounded-r-none"
                    >
                        <option value="all">All Categories</option>

                        {Object.entries(categoryItems).map(([key, value]) => (
                            <option key={key} value={key}>
                                {value}
                            </option>
                        ))}
                    </select>

                    <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                </div>

                {/* Price Sorting */}
                <div className="relative">
                    <select
                        value={sortPriceOrder}
                        onChange={(e) => {
                            setSortPriceOrder(e.target.value);
                            setSortOrder('');
                        }}
                        className="h-11 w-full appearance-none rounded-md border border-zinc-300 bg-white px-4 pr-10 text-xs uppercase tracking-wide text-zinc-600 outline-none transition focus:border-teal-500 sm:rounded-none sm:border-l-0 sm:border-r-0"
                    >
                        <option value="">Price Range</option>
                        <option value="low-high">Low - High</option>
                        <option value="high-low">High - Low</option>
                    </select>

                    <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                </div>

                {/* Name Sorting */}
                <div className="relative">
                    <select
                        value={sortOrder}
                        onChange={(e) => {
                            setSortOrder(e.target.value);
                            setSortPriceOrder('');
                        }}
                        className="h-11 w-full appearance-none rounded-md border border-zinc-300 bg-white px-4 pr-10 text-xs uppercase tracking-wide text-zinc-600 outline-none transition focus:border-teal-500 sm:rounded-l-none"
                    >
                        <option value="">Sort By Name</option>
                        <option value="a-z">Name: A to Z</option>
                        <option value="z-a">Name: Z to A</option>
                    </select>

                    <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
                    />
                </div>

            </div>

            {/* Destination Count */}
            <p className="mt-3 text-xs text-zinc-500">
                Showing {sortedDestinations.length} destinations
            </p>

            {/* Destination Cards */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-6">

                    {sortedDestinations.length === 0 ? (
                        <p className="py-10 text-center text-zinc-500">
                            No destinations found!
                        </p>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {sortedDestinations.map((destination) => (
                                <DestinationCard
                                    key={destination._id}
                                    destination={destination}
                                />
                            ))}

                        </div>
                    )}

                </div>
            </section>

        </section>
    );
};

export default Sort;
