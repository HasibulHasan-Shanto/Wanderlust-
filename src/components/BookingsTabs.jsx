"use client";

import Image from "next/image";
import { CalendarDays, MapPin, Eye, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function BookingsTabs({ book }) {
  const {
    destinationName,
    // imageUrl,
    departureDate,
    _id,
    price,
    status
  } = book;
  const router = useRouter()
  const handleDeleteBook = async (_id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${_id}`, {
      method: 'DELETE'
    })
    const data = await res.json()
    console.log('delete data from bookings', data);
    if (data.deletedCount > 0) {
      router.push('/bookings')
    }
  }
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 border border-gray-200 rounded-md p-3 bg-white  mb-2">

      {/* Destination Image */}
      <div className="w-full sm:w-46.25 h-26.25 relative shrink-0">
        <Image
          src={book.destination?.imageUrl}
          alt={book.destination.destinationName}
          fill
          className="object-cover rounded-sm"
          sizes="185px"
        />
      </div>

      {/* Booking Details */}
      <div className="flex-1 w-full">
        <h2 className="text-lg font-semibold text-gray-900 mt-1">
          {book.destination.destinationName}
        </h2>

        <div className="flex flex-col gap-1 text-xs text-gray-500 mt-1">
          <p className="flex items-center gap-1">
            <CalendarDays size={13} />
            Departure: {new Date(book.destination.departureDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </p>

          <p className="flex items-center gap-1">
            <MapPin size={13} />
            Booking ID: {_id}
          </p>
        </div>

        <p className="text-xl font-semibold text-cyan-600 mt-1">
          ${book.destination.price}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => handleDeleteBook(_id)}
          className="flex items-center gap-1 text-xs text-red-500 border border-red-200 px-3 py-2 rounded-sm hover:bg-red-50 transition"
        >
          <Trash2 size={13} />
          Cancel
        </button>

        <Link href={`/destinations/${book.destination._id}`}>
          <button
            className="flex items-center gap-1 text-xs text-white bg-cyan-600 px-3 py-2 rounded-sm hover:bg-cyan-700 transition"
          >
            <Eye size={13} />
            View
          </button>
        </Link>
      </div>

    </div>
  );
}
