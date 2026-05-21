import { ArrowRight, Award, Building2, Factory, Globe2, ShieldCheck, Store, Users } from "lucide-react";
import Image from "next/image";

const journey = [
  {
    title: "A Fragmented Category",
    description:
      "A vital food product was still moving through informal systems where quality and value were too easily lost.",
    icon: Building2,
  },
  {
    title: "A Clear Standard",
    description:
      "Roki focused on cleaner, low-FFA palm oil supported by better sourcing, handling, storage, and distribution.",
    icon: ShieldCheck,
  },
  {
    title: "A Broader Market",
    description:
      "The business now serves retail, bulk, white-label, specialty, and export-linked buyers.",
    icon: Store,
  },
  {
    title: "A Bigger Ambition",
    description:
      "To help African palm oil stand as a trusted, premium, commercially competitive product.",
    icon: Globe2,
  },
];

const recognition = [
  "Recognition among Africa's 100 Most Influential Women",
  "WEIDE recipient by the World Trade Organization",
  "Top 10 Womenpreneur recognition by Access Bank",
  "Participation in regional and international entrepreneurship programs",
];

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[color:var(--cream-50)]">
      <section className="relative min-h-[82vh] overflow-hidden">
        <Image
          src="https://cdn.businessday.ng/2019/07/oil-palm-plantation.jpg"
          alt="Oil palm plantation"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/35" />
        <div className="relative z-10 mx-auto flex min-h-[82vh] container-fluid items-end px-4 pb-16 md:pb-24">
          <div className="max-w-5xl text-white">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[color:var(--sun-400)]">
              Our Story
            </p>
            <h1 className="font-display text-5xl font-semibold leading-tight md:text-7xl">
              Reframing African palm oil for the markets it deserves.
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/88 md:text-xl">
              Roki Palmoil began with a simple belief: palm oil should not be treated as an
              inconsistent commodity when it can be a trusted, quality-led African food product.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#standard" className="inline-flex items-center justify-center gap-2 bg-white px-6 py-3 font-medium text-[color:var(--leaf-900)] transition-colors hover:bg-white/90">
                Our Standard
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#origin" className="inline-flex items-center justify-center gap-2 border border-white/70 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10">
                How It Started
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid container-fluid gap-10 px-4 md:grid-cols-4">
          {journey.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-[color:var(--clay-300)]/60 p-6">
                <Icon className="mb-5 h-7 w-7 text-[color:var(--leaf-600)]" />
                <h2 className="text-lg font-semibold text-[color:var(--leaf-900)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[color:var(--bark-900)]/72">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="standard" className="py-20">
        <div className="mx-auto grid container-fluid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              The Standard
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              Quality is not a slogan. It is the operating model.
            </h2>
          </div>
          <div className="space-y-6 text-[color:var(--bark-900)]/78">
            <p>
              Palm oil has always carried cultural, nutritional, and commercial value. The problem has
              rarely been demand. The problem has been the lack of systems that protect quality from
              source to buyer.
            </p>
            <p>
              Roki is building around the parts of the chain that matter most: cleaner sourcing,
              improved processing practices, strategic storage, reliable handling, and organized
              distribution.
            </p>
            <p>
              That discipline allows us to serve buyers who need palm oil they can present, resell,
              cook with, package, or move into larger markets with confidence.
            </p>
          </div>
        </div>
      </section>

      <section id="origin" className="bg-white py-20">
        <div className="mx-auto grid container-fluid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              The Origin
            </p>
            <h2 className="font-display text-4xl font-semibold text-[color:var(--leaf-900)] md:text-6xl">
              Built from business discipline and market insight.
            </h2>
          </div>
          <div className="space-y-6 text-[color:var(--bark-900)]/78">
            <p>
              Roki was founded by Ifeyinwa Ogar after more than eight years in commercial banking,
              where she worked closely with SMEs and saw how structure, access, and financial
              discipline changed the trajectory of businesses.
            </p>
            <p>
              That experience shaped the company, but the story is bigger than one founder. Roki is a
              response to a market gap: a high-demand African product needing better standards, better
              supply coordination, and stronger commercial presentation.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {recognition.map((item) => (
                <div key={item} className="flex gap-3 bg-[color:var(--mist-100)]/60 p-4">
                  <Award className="mt-1 h-5 w-5 flex-shrink-0 text-[color:var(--sun-400)]" />
                  <p className="text-sm leading-6">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto container-fluid px-4">
          <div className="mb-12 max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              What Comes Next
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              From local distribution to a stronger African food brand.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { text: "Expand consistent supply for distributors, supermarkets, resellers, and export-linked buyers.", icon: Factory },
              { text: "Strengthen opportunities for women processors, suppliers, and rural livelihoods.", icon: Users },
              { text: "Grow branded, bulk, white-label, and specialty palm oil lines.", icon: Store },
              { text: "Position African palm oil as a product with quality, dignity, and commercial strength.", icon: Globe2 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex gap-4 bg-white p-6">
                  <Icon className="mt-1 h-5 w-5 flex-shrink-0 text-[color:var(--leaf-600)]" />
                  <p className="text-[color:var(--bark-900)]/78">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--leaf-900)] py-20 text-[color:var(--cream-50)]">
        <div className="mx-auto container-fluid px-4">
          <div className="max-w-4xl">
            <p className="text-2xl font-display leading-10 md:text-4xl md:leading-[1.25]">
              Africa should not only produce valuable agricultural products. Africa should own,
              refine, and lead the value they create.
            </p>
            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 bg-[color:var(--sun-400)] px-6 py-3 font-medium text-[color:var(--bark-900)] transition-colors hover:bg-[color:var(--sun-400)]/90"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
