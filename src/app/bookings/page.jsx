import BookingsTabs from "@/components/BookingsTabs";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const metadata = {
  title: "My Bookings | Wanderlast",
  description: "Manage your upcoming, completed and cancelled trips.",
};

export default async function BookingsPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  const user = session?.user
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${user?.email}`)
  const bookings = await res.json()
  console.log('here is my specific user from db', bookings);
  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            My Bookings
          </h1>
          <p className="mt-3 text-base text-zinc-500">
            Keep track of every journey in one place:
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          {
            bookings.map((book, index) => <BookingsTabs key={index} book={book}></BookingsTabs>)
          }
        </div>
      </section>
    </>
  );
}
