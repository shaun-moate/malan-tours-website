import { CtaBanner } from '@/components/CtaBanner';
import { useReveal } from '@/hooks/useReveal';

const FAQ_GROUPS = [
  {
    title: 'Booking and planning',
    items: [
      {
        q: 'How does your pricing work?',
        a: 'All of my guide and driving service costs are agreed upfront with complete transparency, with no hidden fees or surprises.',
      },
      {
        q: 'What is included in a tour quote?',
        a: 'My quotes include the vehicle, fuel, highway tolls, parking fees, insurance, and my accommodation and meals. Your hotel stays, entry tickets to attractions, and personal meals remain separate so you have full control over your budget.',
      },
      {
        q: 'Do we book our own hotels?',
        a: "Yes, you book your own accommodation. This can be done once your itinerary is finalised or, if you'd prefer, you can choose and book your accommodation first and I can build the plan around those. If you need any guidance, I am always happy to recommend reliable hotels along the way.",
      },
      {
        q: 'Can we change our plans during the tour?',
        a: 'There can be flexibility within the plan, for example we can adjust start times, skip stops if anyone needs rest, or switch plans based on the weather.',
      },
    ],
  },
  {
    title: 'Vehicles and family comfort',
    items: [
      {
        q: 'What vehicles are available?',
        a: 'Private car: Ideal for solo travellers and couples; air-conditioned, insured, and plenty of luggage room. Comfortably fits 2 to 3 passengers plus 2 large suitcases and carry-on bags. Mini-bus: Perfect for families and small groups; air-conditioned, insured, and has extra legroom and luggage space. Ideal for 4 to 8 passengers.',
      },
      {
        q: 'How does airport pickup work?',
        a: 'I track your flight in real time and wait in the arrivals hall at Bandaranaike International Airport (CMB) holding a sign with your name, even if your flight is delayed.',
      },
      {
        q: 'Do you provide child car seats?',
        a: "Yes. Let me know your children's ages in advance, and I will arrange suitable child or booster seats.",
      },
    ],
  },
  {
    title: 'Sri Lanka travel tips',
    items: [
      {
        q: 'When is the best time to visit Sri Lanka?',
        a: 'Sri Lanka is a year-round destination with two monsoon seasons. December to April: Best for the West and South Coasts and Hill Country. May to September: Best for the East Coast and Cultural Triangle.',
        boldPrefix: true,
      },
      {
        q: 'How long do drives take between destinations?',
        a: 'Depending on the itinerary, journeys between locations may be a few hours or more, but stops can be built in according to your needs. Just let me know.',
      },
      {
        q: 'Do we need a visa before arriving?',
        a: 'Most visitors must apply online for an Electronic Travel Authorization (ETA) prior to flying, with a passport valid for at least six months from arrival. Check the Sri Lankan government website for guidance before you arrive.',
      },
      {
        q: 'Can we use cards, or should we carry cash?',
        a: "Cards are accepted at many hotels and larger businesses, but cash is useful for local restaurants or roadside stops, small shops, entrance fees, and tips. It's useful to carry some Sri Lankan rupees each day, with a range of denominations to suit all situations. USD are also taken in some places.",
      },
      {
        q: 'Do I need to tip?',
        a: 'It is customary to tip in Sri Lanka for good service. Advise can be provided on how much might be appropriate for different circumstances.',
      },
    ],
  },
];

export function FaqPage() {
  const reveal = useReveal();

  return (
    <div className="pt-24">
      <section className="bg-white px-5 py-14 lg:px-8 lg:py-20">
        <div ref={reveal} className="reveal mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-3xl font-extrabold leading-tight text-lagoon-950 sm:text-4xl lg:text-5xl">
              Frequently asked questions
            </h1>
            <p className="mt-5 text-base leading-relaxed text-lagoon-950/65 sm:text-lg">
              Helpful answers for planning a comfortable, flexible journey through Sri Lanka.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {FAQ_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-xl font-extrabold text-lagoon-950 sm:text-2xl">
                  {group.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {group.items.map((faq) => (
                    <FaqItem
                      key={faq.q}
                      question={faq.q}
                      answer={faq.a}
                      boldPrefix={'boldPrefix' in faq && faq.boldPrefix}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}

function FaqItem({
  question,
  answer,
  boldPrefix = false,
}: {
  question: string;
  answer: string;
  boldPrefix?: boolean;
}) {
  return (
    <details className="group rounded-2xl bg-sand-50 ring-1 ring-lagoon-950/5 transition open:bg-lagoon-50 open:ring-lagoon-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-bold text-lagoon-950 [&::-webkit-details-marker]:hidden">
        {question}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lagoon-100 text-lagoon-700 transition group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="px-6 pb-6 text-sm leading-relaxed text-lagoon-950/70">
        {boldPrefix
          ? answer
              .split(/(?<=[.!?])\s+/)
              .map((sentence, sentenceIndex) => {
                const colonIndex = sentence.indexOf(':');
                if (colonIndex === -1) {
                  return <span key={sentenceIndex} className="block">{sentence}</span>;
                }
                return (
                  <span key={sentenceIndex} className="block">
                    <strong className="font-bold text-lagoon-950">
                      {sentence.slice(0, colonIndex + 1)}
                    </strong>
                    {sentence.slice(colonIndex + 1)}
                  </span>
                );
              })
          : answer}
      </p>
    </details>
  );
}
