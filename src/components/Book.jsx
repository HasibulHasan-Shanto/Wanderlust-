'use client'
import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { useSession } from '@/lib/auth-client';

const Book = ({ destination }) => {
        const {
            data: session,
            isPending, //loading state
            error, //error object
            refetch //refetch the session
        } = useSession()
    const handleBook =async (e) => {
        e.preventDefault()
        const departureDate = e.target.departureDate.value
        const date = new Date()
        const user = session?.user
        console.log('booking done', departureDate, date, user, destination);
        const bookingData = {
            user,
            destination,
            departureDate,
            date
        }
        const res = await fetch('https://wonderlust-drab.vercel.app/bookings', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        })
        const data = await res.json()

    }
    return (
        <div>
            <aside>
                <Card className="sticky top-6 rounded-lg shadow-sm">
                    <CardHeader>
                        <p className="text-sm text-zinc-500">Starting from</p>

                        <CardTitle className="text-3xl font-bold text-teal-600">
                            ${destination.price}
                        </CardTitle>

                        <p className="text-xs text-zinc-500">per person</p>
                    </CardHeader>

                    <CardContent className="space-y-5">

                        <form onSubmit={handleBook}>
                            {/* Departure Date */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-medium">
                                    <CalendarDays className="h-4 w-4" />
                                    Departure Date
                                </label>

                                <Input
                                    type='date'
                                    name='departureDate'
                                    defaultValue={destination.departureDate || "Date not specified"}
                                    className="bg-zinc-50"
                                />
                            </div>

                            <Button
                            type='submit'
                                nativeButton={true}
                                className="w-full bg-teal-600 hover:bg-teal-700"
                            // render={<Link href="/login" />}
                            >
                                Book Now
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </aside>

        </div>
    );
};

export default Book;