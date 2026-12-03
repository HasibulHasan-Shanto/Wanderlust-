export const metadata = {
  title: "Privacy Policy | Wanderlast",
  description: "How Wanderlast collects, uses and protects your data.",
};

const sections = [
  {
    heading: "1. Information We Collect",
    body: "We collect information you provide directly, such as your name, email address, phone number and payment details when you create an account or make a booking. We also automatically collect certain device and usage information.",
  },
  {
    heading: "2. How We Use Your Information",
    body: "We use your information to process bookings, provide customer support, send transactional messages, improve our services and, with your consent, send you travel deals and inspiration.",
  },
  {
    heading: "3. Sharing Your Information",
    body: "We share your information with trusted partners — such as hotels, airlines and payment processors — only as needed to fulfil your booking. We never sell your personal data.",
  },
  {
    heading: "4. Data Security",
    body: "We use industry-standard encryption and security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.",
  },
  {
    heading: "5. Your Rights",
    body: "You may access, update or delete your personal information at any time from your profile page. You can also opt out of marketing communications using the unsubscribe link in any email.",
  },
  {
    heading: "6. Cookies",
    body: "We use cookies and similar technologies to keep you signed in, remember your preferences and understand how you use our site. You can control cookies through your browser settings.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Privacy Policy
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
