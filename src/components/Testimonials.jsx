import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Person2Img from "@/assets/person2.png";
import Person1Img from "@/assets/person1.png";

const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces&w=672&h=672&q=80`;

const testimonials = [
  {
    quote:
      '"The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable."',
    name: "Michael Chen",
    location: "Singapore",
    photo: Person2Img,
    photoAlt: "Portrait of Michael Chen",
  },
  {
    quote:
      '"Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!"',
    name: "Sarah Johnson",
    location: "New York, USA",
    photo: Person1Img,
    photoAlt: "Portrait of Sarah Johnson",
  },
  {
    quote:
      '"Japan Was A Dream Come True! The Blend Of Ancient Temples And Modern Cities Left Us Speechless. Every Meal Was A Work Of Art."',
    name: "Emily Rodriguez",
    location: "London, UK",
    photo: unsplash("1494790108377-be9c29b29330"),
    photoAlt: "Portrait of Emily Rodriguez",
  },
  {
    quote:
      '"The Safari In Kenya Was Truly Life-Changing. We Saw The Big Five And Our Guide Knew Every Animal By Name."',
    name: "James Wilson",
    location: "Sydney, Australia",
    photo: unsplash("1500648767791-00dcc994a43e"),
    photoAlt: "Portrait of James Wilson",
  },
  {
    quote:
      '"Paris Never Disappoints. From The Little Cafes To The River Seine At Night, Every Moment Felt Like A Scene From A Movie."',
    name: "Sophia Martinez",
    location: "Madrid, Spain",
    photo: unsplash("1438761681033-6461ffad8d80"),
    photoAlt: "Portrait of Sophia Martinez",
  },
  {
    quote:
      '"We Spent Two Weeks In Iceland Chasing Waterfalls And Northern Lights. Every Single Detail Was Planned Flawlessly."',
    name: "Lukas Muller",
    location: "Berlin, Germany",
    photo: unsplash("1507003211169-0a1dd7228f2d"),
    photoAlt: "Portrait of Lukas Muller",
  },
  {
    quote:
      '"Our Overwater Villa In The Maldives Was Even Better Than The Pictures. Crystal Clear Water And Sunsets We Will Never Forget."',
    name: "Aisha Rahman",
    location: "Dubai, UAE",
    photo: unsplash("1544005313-94ddf0286df2"),
    photoAlt: "Portrait of Aisha Rahman",
  },
  {
    quote:
      '"Exploring The Ancient Ruins With Our Local Guide Was The Highlight Of Our Entire Year Of Travel. Simply Amazing."',
    name: "Olivia Brown",
    location: "Toronto, Canada",
    photo: unsplash("1524504388940-b1c1722653e1"),
    photoAlt: "Portrait of Olivia Brown",
  },
  {
    quote:
      '"From The Busy Souks Of Marrakech To The Quiet Nights In The Desert, Morocco Took Our Breath Away Completely."',
    name: "Thomas Anderson",
    location: "Chicago, USA",
    photo: unsplash("1506794778202-cad84cf45f1d"),
    photoAlt: "Portrait of Thomas Anderson",
  },
  {
    quote:
      '"New Zealand Mountains And Lakes Look Unreal In Person. Every Hike Was Worth The Early Morning Start."',
    name: "Priya Patel",
    location: "Mumbai, India",
    photo: unsplash("1534528741775-53994a69daeb"),
    photoAlt: "Portrait of Priya Patel",
  },
];

const slides = testimonials.flatMap((testimonial) => [
  { kind: "quote", ...testimonial },
  { kind: "photo", ...testimonial },
]);

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Soft transition from the light-cyan section above */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#e5f5f9] to-transparent" />

      <div className="relative mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-16">
        <Carousel>
          <div className="flex items-start justify-between gap-6">
            <div>
              <h2 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
                What Travelers Say
              </h2>
              <p className="mt-3 text-base text-zinc-500">
                Real experiences from our happy travelers
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <CarouselPrevious className="my-0 size-11 static" />
              <CarouselNext className="my-0 size-11 static" />
            </div>
          </div>

          <CarouselContent className="mt-10">
            {slides.map((slide, index) => (
              <CarouselItem
                key={`${slide.name}-${slide.kind}-${index}`}
                className="md:basis-1/2 lg:basis-1/4"
              >
                {slide.kind === "quote" ? (
                  <figure className="flex h-full flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6">
                    <blockquote className="text-base leading-7 text-zinc-900">
                      {slide.quote}
                    </blockquote>
                    <figcaption className="mt-8">
                      <p className="text-sm font-medium text-cyan-600">
                        — {slide.name}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {slide.location}
                      </p>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="h-full overflow-hidden rounded-lg bg-zinc-100">
                    <Image
                      src={slide.photo}
                      alt={slide.photoAlt}
                      width={672}
                      height={672}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
