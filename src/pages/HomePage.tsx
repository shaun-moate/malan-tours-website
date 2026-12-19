import { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Map as MapIcon,
  MessageCircle,
  Quote,
  Route,
  Bus,
  CalendarCheck,
  Wallet,
  X,
} from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { useReveal } from '@/hooks/useReveal';
import { whatsappUrl } from '@/config';

const HERO_IMG =
  'https://images.pexels.com/photos/34128249/pexels-photo-34128249.jpeg?auto=compress&cs=tinysrgb&w=1920';

const WHY_POINTS = [
  {
    icon: MapIcon,
    title: 'A lifetime of local knowledge',
    body: "Sri Lanka is my home, and I have spent a lifetime getting to know its roads, people, and quieter corners, along with 13+ years as a guide. Travelling with a local means someone who speaks the language, can advise on local etiquette and fair pricing, and share locations and experiences you may otherwise miss.",
  },
  {
    icon: CalendarCheck,
    title: 'A trip shaped around you',
    body: 'Work with me one to one to design an itinerary around your interests and the season you travel. Once on the road, nothing is set in stone, and I easily adapt the pace to suit the weather or how you feel each day.',
  },
  {
    icon: Bus,
    title: 'A safe pair of hands',
    body: "Travel stress-free in a clean, air-conditioned, insured car or a spacious mini-bus (depending on the size of your party). As your dedicated driver, I bring years of experience to navigate Sri Lanka's winding, busy roads safely.",
  },
  {
    icon: Wallet,
    title: 'Honest, upfront pricing',
    body: 'Book directly with me rather than through an agency. All vehicle, fuel, and driver costs are agreed upon upfront with no hidden fees, surprise extras, or middleman markups.',
  },
];

const GUEST_MEMORIES = [
  'IMG-20261213-WA0011.jpg',
  'IMG-20261213-WA0015.jpg',
  'IMG-20261213-WA0006.jpg',
  'IMG-20261213-WA0008.jpg',
  'IMG-20261213-WA0012.jpg',
  'IMG-20261213-WA0019.jpg',
  'IMG-20261213-WA0013.jpg',
  'IMG-20261213-WA0016.jpg',
  'IMG-20261213-WA0007.jpg',
  'IMG-20261213-WA0014.jpg',
  'IMG-20261213-WA0021.jpg',
  'IMG-20261213-WA0023.jpg',
  'IMG-20261213-WA0056.jpg',
  'motion_photo_5912752604894337178.jpg',
];

const PULL_QUOTE = {
  text: 'Malan gave us a fantastic opportunity to experience the real Sri Lanka, its people, culture and everyday life.',
  author: 'Lesley and Mike, UK',
};

const INCLUDED_ITEMS = [
  'Vehicle, fuel, highway tolls, and parking fees',
  'Insurance throughout the journey',
  "Malan's accommodation and meals",
  'Airport pickup and drop-off',
  'A flexible, day-by-day plan agreed upfront',
];

const SEPARATE_ITEMS = [
  'Your hotel stays',
  'Entry tickets to attractions',
  'Your personal meals',
];

const HOW_STEPS = [
  {
    icon: MessageCircle,
    title: 'Share your ideas',
    body: "Tell me your dates, group size, ages, and interests. I'll add suggestions from my local knowledge, and together we shape the idea.",
  },
  {
    icon: Route,
    title: 'Your tailored plan',
    body: 'I put the route together around the time of year you travel, then send it for your review with transparent costs. You can choose to book your hotels before or after we have agreed the itinerary (recommendations can be provided if required).',
  },
  {
    icon: ClipboardCheck,
    title: 'Agreement and deposit',
    body: "Once you're happy, we confirm with a deposit. If anything needs to change before the trip begins, I'm happy to discuss how we can accommodate it.",
  },
];

const TESTIMONIALS = [
  {
    quote: `We had a wonderful experience with Malan Tours exploring Sri Lanka, visiting Colombo, Dambulla, Anuradhapura, Ella and Ahungalla. Malan gave us a fantastic opportunity to experience the real Sri Lanka, its people, culture and everyday life. He was absolutely wonderful with our grandchildren, so warm, patient and kind, and an amazing driver, confidently navigating even the most challenging roads. We couldn’t have asked for a better guide and companion for our journey. Highly recommend Malan Tours to anyone visiting this beautiful country!`,
    author: 'Lesley and Mike, UK',
  },
  {
    quote: `Malan was one of the best guides I’ve ever had. At 87, I’ve had many over the years and I can truthfully say that he’s the best. From the start, he made the pick-up from the airport so easy. Throughout the trip, nothing was too much trouble, and he found places to visit that I didn't even know were there. Because of him, I will be coming back to Sri Lanka. You won’t find a better, more reliable guide anywhere.`,
    author: 'Alan, UK',
  },
  {
    quote: `Malan was a fantastic tour guide when we visited Sri Lanka. He welcomed us so kindly at the airport with soft toys for our children to help them feel comfortable on the journey. When we travel, we love seeing all the local places rather than just the obvious tourist spots, and he was great at making that happen. Whether it was taking us to family-run restaurants or organising painting experiences for our children, he thought of everything to make our trip that little bit more memorable. He was so considerate and helpful, quickly feeling like part of our family. We also really appreciated how flexible he was with our plans whenever we needed extra rest or had to adjust for weather changes. Sri Lanka is a beautiful country, and we can't thank him enough for his guidance.`,
    author: 'Kelly, Shaun and the kids, Australia',
  },
];

function SectionHeading({
  title,
  subtitle,
  nowrap = false,
}: {
  title: string;
  subtitle?: string;
  nowrap?: boolean;
}) {
  return (
    <div
      className={`mx-auto text-center ${nowrap ? 'max-w-4xl' : 'max-w-2xl'}`}
    >
      <h2
        className={`font-display text-3xl font-extrabold leading-tight text-lagoon-950 sm:text-4xl ${nowrap ? 'lg:whitespace-nowrap' : ''}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-lagoon-950/65">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function HomePage() {
  const heroReveal = useReveal();
  const whyReveal = useReveal();
  const howReveal = useReveal();
  const stepsReveal = useReveal();
  const storiesReveal = useReveal();
  const [testimonialStart, setTestimonialStart] = useState(0);

  const shiftTestimonials = (direction: number): void => {
    setTestimonialStart(
      (current) =>
        (current + direction + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  const visibleTestimonials = Array.from(
    { length: TESTIMONIALS.length },
    (_, index) =>
      TESTIMONIALS[(testimonialStart + index) % TESTIMONIALS.length],
  );

  return (
    <div>
      {/* Hero */}
      <section id="home" className="relative min-h-[86vh]">
        <img
          src={HERO_IMG}
          alt="Sunrise over Sigiriya Rock Fortress, Sri Lanka"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-lagoon-950/70 via-lagoon-950/45 to-lagoon-950/80" />

        <div className="relative mx-auto flex min-h-[86vh] max-w-6xl flex-col items-center justify-center px-5 pb-14 pt-28 text-center lg:px-8">
          <h1 className="animate-fade-up mt-0 max-w-3xl font-display text-4xl font-extrabold leading-[1.15] text-white [animation-delay:120ms] sm:text-5xl lg:text-6xl">
            Discover the real Sri Lanka with{' '}
            <span className="text-mango-300">Malan Tours</span>
          </h1>

          <p className="animate-fade-up mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/90 [animation-delay:220ms] sm:text-lg">
            Private tours by a trusted local driver and guide
          </p>

          <div className="animate-fade-up mt-9 [animation-delay:320ms]">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-display text-base font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" />
              Contact me to plan your trip
            </a>
          </div>
        </div>
      </section>

      {/* Guest pull quote */}
      <section className="bg-sand-50 px-5 py-10 lg:px-8 lg:py-12">
        <figure className="reveal mx-auto max-w-3xl text-center">
          <Quote className="mx-auto h-8 w-8 text-lagoon-600" />
          <blockquote className="mt-4 font-display text-2xl font-bold leading-snug text-lagoon-950 sm:text-3xl">
            “{PULL_QUOTE.text}”
          </blockquote>
          <figcaption className="mt-4 font-display text-sm font-bold text-lagoon-950/70">
            – {PULL_QUOTE.author}
          </figcaption>
        </figure>
      </section>

      {/* Why travel with us */}
      <section className="bg-sand-100 px-5 py-20 lg:px-8 lg:py-24">
        <div ref={whyReveal} className="reveal mx-auto max-w-6xl">
          <SectionHeading
            title="Why use Malan Tours?"
            subtitle="Travel in comfort and at your own pace, with a local guide by your side."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {WHY_POINTS.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="group rounded-3xl bg-white p-7 shadow-md shadow-lagoon-950/5 ring-1 ring-lagoon-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lagoon-100 text-lagoon-700 transition group-hover:bg-mango-200 group-hover:text-mango-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-lagoon-950">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-lagoon-950/65">
                  {body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full bg-lagoon-700 px-6 py-3.5 font-display text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-lagoon-800"
            >
              More about Malan
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-sand-50 px-5 py-20 lg:px-8 lg:py-24">
        <div ref={howReveal} className="reveal mx-auto max-w-6xl">
          <SectionHeading
            title="What your quote includes"
            subtitle="Everything is agreed upfront, with no hidden fees or surprise extras."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-7 shadow-md shadow-lagoon-950/5 ring-1 ring-lagoon-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
              <h3 className="font-display text-lg font-bold text-lagoon-950">Included in your quote</h3>
              <ul className="mt-4 space-y-2.5">
                {INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-lagoon-950/70"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-3xl bg-white p-7 shadow-md shadow-lagoon-950/5 ring-1 ring-lagoon-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
              <h3 className="font-display text-lg font-bold text-lagoon-950">Kept separate, so you stay in control</h3>
              <ul className="mt-4 flex-1 space-y-2.5">
                {SEPARATE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-lagoon-950/70"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-mango-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#tours"
                className="mt-7 inline-flex items-center self-start gap-1.5 rounded-full bg-lagoon-700 px-5 py-2.5 font-display text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-lagoon-800"
              >
                See where we can go
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white px-5 py-20 lg:px-8 lg:py-24">
        <div ref={stepsReveal} className="reveal mx-auto max-w-6xl">
          <SectionHeading
            title="How it works"
            subtitle="Every journey is built from scratch around you, in three simple steps."
          />
          <div className="mt-12 max-w-3xl mx-auto">
            <ol className="relative space-y-8">
              <span
                aria-hidden
                className="absolute bottom-8 left-[1.375rem] top-8 w-px bg-gradient-to-b from-lagoon-200 via-lagoon-300 to-lagoon-100"
              />
              {HOW_STEPS.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="relative flex gap-5">
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lagoon-600 text-white shadow-md shadow-lagoon-600/30 ring-4 ring-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="pt-1">
                    <p className="font-display text-xs font-bold tracking-[0.2em] text-lagoon-600">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-lagoon-950">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-lagoon-950/65">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center font-display text-base font-bold text-lagoon-700 sm:text-lg">
              Plans can stay flexible: we adjust on the spot for weather, energy
              levels, or new discoveries.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Guests leave as friends"
            subtitle="A few words from travellers who explored Sri Lanka with Malan."
          />
          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => shiftTestimonials(-1)}
              aria-label="Show previous testimonials"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lagoon-700 shadow-sm ring-1 ring-lagoon-950/10 transition hover:bg-lagoon-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex flex-1 gap-3 overflow-hidden">
              {visibleTestimonials.map(({ quote, author }) => (
                <article
                  key={author}
                  className="flex min-w-full max-w-full flex-shrink-0 flex-col rounded-2xl bg-sand-50 p-4 shadow-sm ring-1 ring-lagoon-950/5 transition duration-300 hover:-translate-y-1 hover:bg-lagoon-50 hover:shadow-md sm:min-w-[calc(50%-0.375rem)] sm:max-w-[calc(50%-0.375rem)] md:min-w-[calc(33.333%-0.5rem)] md:max-w-[calc(33.333%-0.5rem)]"
                >
                  <Quote className="h-4 w-4 shrink-0 text-lagoon-600" />
                  <p className="mt-2.5 flex-1 text-[0.8rem] leading-relaxed text-lagoon-950/65">
                    “{quote}”
                  </p>
                  <div className="my-2.5 h-px w-8 bg-lagoon-100" />
                  <p className="font-display text-[0.7rem] font-bold text-lagoon-950/80">
                    – {author}
                  </p>
                </article>
              ))}
            </div>
            <button
              type="button"
              onClick={() => shiftTestimonials(1)}
              aria-label="Show more testimonials"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lagoon-700 shadow-sm ring-1 ring-lagoon-950/10 transition hover:bg-lagoon-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Guest memories */}
      <section className="bg-white px-5 py-20 lg:px-8 lg:py-24">
        <div ref={storiesReveal} className="reveal mx-auto max-w-6xl">
          <SectionHeading
            title="The best part of the journey is sharing it"
            subtitle="Real moments from travellers who explored Sri Lanka with Malan, from city streets and mountain views to roadside king coconuts."
            nowrap
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {GUEST_MEMORIES.map((image) => (
              <figure
                key={image}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-100 shadow-sm ring-1 ring-lagoon-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                <img
                  src={`/${image}`}
                  alt="Guests enjoying a memorable Sri Lankan journey with Malan"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-2 bottom-2 rounded-xl bg-lagoon-950/75 px-2.5 py-2 text-center text-[0.65rem] font-bold text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100 sm:inset-x-3 sm:bottom-3 sm:px-3 sm:text-xs">
                  A real Malan Tours memory
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}

