import Link from "next/link";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";

export const metadata = {
  title: "Help Center | Wanderlast",
  description: "Get help with your Wanderlast account and bookings.",
};

const faqs = [
  {
    question: "How do I book a trip?",
    answer:
      "Browse our destinations, pick the trip you like and click Book Now. You'll be guided through login and checkout to confirm your reservation.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Yes. Open My Bookings, select the trip and choose your option. Changes are subject to the cancellation policy shown at checkout.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, as well as popular digital wallets. All payments are processed securely.",
  },
  {
    question: "Do I need travel insurance?",
    answer:
      "Travel insurance is optional but recommended. It covers unexpected cancellations, medical emergencies and lost baggage.",
  },
  {
    question: "How do I contact support?",
    answer:
      "Our team is available 24/7. Call us at 786 901 1622, email info@wandarland.com or use the form below.",
  },
];

const contactChannels = [
  {
    icon: Phone,
    label: "Call Us",
    value: "786 901 1622",
    href: "tel:7869011622",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@wandarland.com",
    href: "mailto:info@wandarland.com",
  },
  {
    icon: MessageCircle,
    label: "Live Chat",
    value: "Available 24/7",
    href: "/help",
  },
];

export default function HelpPage() {
  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Help Center
          </h1>
          <p className="mt-3 text-base text-zinc-500">
            Find answers to common questions or reach out to our team
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl text-zinc-900">Frequently asked questions</h2>

          <div className="mt-6 divide-y divide-zinc-100 rounded-lg border border-zinc-200/80 bg-white">
            {faqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-zinc-900">
                  {faq.question}
                  <ChevronDown
                    className="size-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <h2 className="mt-12 text-2xl text-zinc-900">Contact us</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="rounded-lg border border-zinc-200/80 bg-white p-6 text-center transition-colors hover:border-cyan-300"
              >
                <channel.icon
                  className="mx-auto size-6 text-cyan-600"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-medium text-zinc-900">
                  {channel.label}
                </p>
                <p className="mt-1 text-sm text-zinc-500">{channel.value}</p>
              </a>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-zinc-500">
            Still need help?{" "}
            <Link
              href="/login"
              className="font-medium text-cyan-600 transition-colors hover:text-cyan-700"
            >
              Log in
            </Link>{" "}
            to submit a support ticket.
          </p>
        </div>
      </section>
    </>
  );
}
