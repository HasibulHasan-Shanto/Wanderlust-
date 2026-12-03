export const metadata = {
  title: "Terms of Service | Wanderlast",
  description: "The terms and conditions of using Wanderlast.",
};

const sections = [
  {
    heading: "1. Acceptance of Terms",
    body: "By accessing or using Wanderlast, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this site.",
  },
  {
    heading: "2. Bookings & Payments",
    body: "All bookings are subject to availability. Prices are quoted in USD and may change without notice. A booking is confirmed only after payment has been received and a confirmation has been issued.",
  },
  {
    heading: "3. Cancellations & Refunds",
    body: "Cancellation policies vary by trip and are displayed at checkout. Refunds, when applicable, are processed to the original payment method within 7–10 business days.",
  },
  {
    heading: "4. User Responsibilities",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and complete information.",
  },
  {
    heading: "5. Limitation of Liability",
    body: "Wanderlast shall not be liable for any indirect, incidental or consequential damages arising out of the use of our services or the content available on this site.",
  },
  {
    heading: "6. Changes to Terms",
    body: "We reserve the right to update these terms at any time. Continued use of the site after changes constitutes acceptance of the new terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-base text-zinc-500">
            Last updated: January 01, 2026
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-medium text-zinc-900">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-7 text-zinc-500">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
