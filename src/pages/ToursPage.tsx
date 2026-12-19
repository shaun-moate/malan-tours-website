import { Compass } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { useReveal } from '@/hooks/useReveal';
import { whatsappUrl } from '@/config';

const REGIONS = [
  {
    title: 'The cultural triangle and village life',
    intro:
      'Step back over two thousand years in the heart of Sri Lanka\u2019s historic plains while experiencing authentic rural hospitality.',
    imageSuggestion: 'Sunrise over Sigiriya Lion Rock',
    image:
      'https://images.pexels.com/photos/34128249/pexels-photo-34128249.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Sunrise over the Sigiriya Rock Fortress surrounded by greenery and water',
    highlights: [
      'Sigiriya and Dambulla: Climb the iconic Sigiriya Lion Rock at sunrise before the heat and crowds arrive, and explore the ancient Dambulla Cave Temple.',
      'Polonnaruwa and Anuradhapura: Discover sprawling ancient kingdoms, sacred stupas, and the famous rock-carved Buddha statues at Polonnaruwa\u2019s Gal Vihara.',
      'Authentic village experiences: Enjoy a traditional village-style catamaran boat ride, join a hands-on Sri Lankan cooking class and sit down for a home-cooked village lunch, or learn to paint using traditional techniques with colours crafted from the natural environment.',
      'Pinnawala Elephant Sanctuary: Stop en route to Dambulla to see rescued elephants bathing and feeding at the sanctuary.',
    ],
  },
  {
    title: 'The hill country (tea estates and scenic trains)',
    intro:
      'Trade the tropical heat for cool mountain air, cascading waterfalls, and emerald-green plantations.',
    imageSuggestion:
      'Emerald tea plantation hills, or the Nine Arch Bridge in Ella',
    image:
      'https://images.pexels.com/photos/4769075/pexels-photo-4769075.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'A blue train crossing the Nine Arch Bridge in Ella, surrounded by lush forest',
    highlights: [
      'Kandy: Visit the sacred Temple of the Tooth Relic, stroll through the Peradeniya Royal Botanical Gardens, and explore the vibrant hillside city.',
      'Nuwara Eliya and tea country: Wind past dramatic waterfalls and tour working tea estates and factories to see how world-famous Ceylon tea is made.',
      'Ella and iconic landmarks: Walk across the famous Nine Arch Bridge, hike Little Adam\u2019s Peak, visit Ravana Falls, and see the unique loop track at Demodara Railway Station, plus experience the iconic hill-country train ride.',
    ],
  },
  {
    title: 'Wildlife and national parks',
    intro:
      'Sri Lanka packs remarkable biodiversity into a compact island, making ethical, well-timed safaris a highlight for both couples and families.',
    imageSuggestion:
      'Wild elephants grazing on a safari in Udawalawe or Minneriya',
    image:
      'https://images.pexels.com/photos/41253359/pexels-photo-41253359.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Wild elephants grazing in a green field near a water body on safari',
    highlights: [
      'Udawalawe and Yala national parks: Spot herds of wild elephants, crocodiles, exotic birds, and elusive leopards with experienced safari trackers.',
      'Minneriya and Kaudulla: Combine your cultural triangle sightseeing with an afternoon jeep safari to see wild elephants gathering around ancient reservoirs.',
    ],
  },
  {
    title: 'The south and east coasts (beaches, surfing and marine life)',
    intro:
      'Unwind by the Indian Ocean with golden beaches, surf towns, and historic coastal streets.',
    imageSuggestion:
      'Golden-hour surfers on Weligama beach, or Galle Fort walls at sunset',
    image:
      'https://images.pexels.com/photos/11116033/pexels-photo-11116033.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'The Galle lighthouse and Indian Ocean seen from the fort walls',
    highlights: [
      'Bentota and Galle Fort: Base yourself on the southwest coast for easy day trips to the 17th-century Dutch Fort in Galle and local turtle beaches and conservation hatcheries.',
      'Weligama and Mirissa: Catch waves with beginner-friendly surfing along Weligama\u2019s sandy bay, or head out on a morning boat trip for seasonal whale watching.',
      'East coast beaches (Trincomalee and Passikudah): Enjoy calm, turquoise waters and snorkelling when the southwest monsoon visits the south coast.',
    ],
  },
];

export function ToursPage() {
  const headerReveal = useReveal();
  const regionsReveal = useReveal();

  return (
    <div className="pt-24">
      {/* Intro */}
      <section className="bg-white px-5 py-14 lg:px-8 lg:py-20">
        <div
          ref={headerReveal}
          className="reveal mx-auto max-w-3xl text-center"
        >
          <h1 className="font-display text-3xl font-extrabold leading-tight text-lagoon-950 sm:text-4xl lg:text-5xl">
            Where we can go
          </h1>
          <p className="mt-5 text-base leading-relaxed text-lagoon-950/65 sm:text-lg">
            Every traveller visits Sri Lanka for different reasons: some want
            ancient history and mist-covered tea plantations, while others are
            here for wildlife safaris, surfing, or local village life. All
            journeys are built from scratch around your interests, pace, and
            travel dates.
          </p>
          <p className="mt-4 text-base leading-relaxed text-lagoon-950/65 sm:text-lg">
            Browse the regions below for inspiration, then contact me to
            start planning.
          </p>
        </div>
      </section>

      {/* Regions and highlights */}
      <section className="bg-sand-50 px-5 py-16 lg:px-8 lg:py-24">
        <div ref={regionsReveal} className="reveal mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-lagoon-950 sm:text-4xl">
              Regions and highlights
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {REGIONS.map((region, i) => (
              <article
                key={region.title}
                className="overflow-hidden rounded-[2rem] bg-white shadow-md shadow-lagoon-950/5 ring-1 ring-lagoon-950/5 transition duration-300 hover:shadow-xl"
              >
                <div className="grid gap-0 lg:grid-cols-[38%_1fr]">
                  <div
                    className={`relative min-h-56 bg-sand-100 lg:min-h-0 ${
                      i % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={region.image}
                      alt={region.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-9">
                    <h3 className="font-display text-xl font-extrabold leading-snug text-lagoon-950 sm:text-2xl">
                      {region.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-lagoon-950/70 sm:text-base">
                      {region.intro}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {region.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-lagoon-950/75"
                        >
                          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                          <span>
                            <strong className="font-bold text-lagoon-950">
                              {h.split(':')[0]}:
                            </strong>{' '}
                            {h
                              .split(':')
                              .slice(1)
                              .join(':')
                              .trim()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
