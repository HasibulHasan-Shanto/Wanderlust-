import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CreditCard, MapPin, Pencil } from "lucide-react";
import Person1Img from "@/assets/person1.png";

export const metadata = {
  title: "My Profile | Wanderlast",
  description: "Manage your personal information and travel preferences.",
};

const stats = [
  { label: "Trips Booked", value: "12", icon: CalendarDays },
  { label: "Countries", value: "8", icon: MapPin },
  { label: "Reward Points", value: "4,250", icon: CreditCard },
];

const personalFields = [
  { id: "name", label: "Full name", value: "Sarah Johnson", type: "text" },
  { id: "email", label: "Email address", value: "sarah.johnson@example.com", type: "email" },
  { id: "phone", label: "Phone number", value: "+1 (555) 012-3456", type: "tel" },
  { id: "location", label: "Location", value: "New York, USA", type: "text" },
];

export default function ProfilePage() {
  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            My Profile
          </h1>
          <p className="mt-3 text-base text-zinc-500">
            Manage your personal information and travel preferences
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          {/* Avatar card */}
          <div className="flex flex-col items-center gap-6 rounded-lg border border-zinc-200/80 bg-white p-8 sm:flex-row">
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-zinc-100">
              <Image
                src={Person1Img}
                alt="Profile photo of Sarah Johnson"
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl text-zinc-900">Sarah Johnson</h2>
              <p className="mt-1 text-sm text-zinc-500">
                sarah.johnson@example.com
              </p>
              <p className="mt-1 text-sm text-zinc-500">New York, USA</p>
            </div>
            <Link
              href="#personal-info"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-4 py-2 text-sm font-semibold tracking-wider text-zinc-700 uppercase transition-colors hover:bg-zinc-50"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit Profile
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-zinc-200/80 bg-white p-6 text-center"
              >
                <stat.icon
                  className="mx-auto size-6 text-cyan-600"
                  aria-hidden="true"
                />
                <p className="mt-3 text-3xl font-semibold text-zinc-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Personal information form */}
          <div
            id="personal-info"
            className="mt-6 rounded-lg border border-zinc-200/80 bg-white p-8"
          >
            <h2 className="text-xl text-zinc-900">Personal Information</h2>
            <form className="mt-6 grid gap-5 sm:grid-cols-2">
              {personalFields.map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-zinc-700"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    defaultValue={field.value}
                    className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label
                  htmlFor="bio"
                  className="block text-sm font-medium text-zinc-700"
                >
                  Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  rows={4}
                  defaultValue="Passionate traveler always looking for the next adventure."
                  className="mt-2 w-full resize-none rounded-md border border-zinc-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-md bg-cyan-500 px-6 py-2.5 text-sm font-semibold tracking-wider text-white uppercase transition-colors hover:bg-cyan-600"
                >
                  Save Changes
                </button>
                <button
                  type="reset"
                  className="rounded-md border border-zinc-200 px-6 py-2.5 text-sm font-semibold tracking-wider text-zinc-700 uppercase transition-colors hover:bg-zinc-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
