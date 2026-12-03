import Image from "next/image";
import ShieldCheckImg from "@/assets/ShieldCheck.png";
import MapTrifoldImg from "@/assets/MapTrifold.png";
import HeadsetImg from "@/assets/Headset.png";

const features = [
  {
    icon: ShieldCheckImg,
    alt: "Shield check icon",
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: MapTrifoldImg,
    alt: "Map icon",
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: HeadsetImg,
    alt: "Headset icon",
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#e5f5f9] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-[2.75rem]">
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-base text-zinc-500">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-zinc-200/80 bg-white p-7"
            >
              <Image
                src={feature.icon}
                alt={feature.alt}
                width={36}
                height={36}
                className="h-9 w-9"
              />
              <h3 className="mt-5 text-xl text-zinc-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
