import { ArrowRight, Building2, Factory, Globe2, Handshake, ShieldCheck, Store, Users } from "lucide-react";

const standards = [
  {
    title: "Clean, Low-FFA Oil",
    description: "Palm oil sourced, handled, and stored with quality control at the center.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable Supply",
    description: "Organized sourcing and distribution for buyers who need consistency, not guesswork.",
    icon: Factory,
  },
  {
    title: "Market-Ready Products",
    description: "Branded, bulk, white-label, and specialty palm oil lines for different channels.",
    icon: Store,
  },
  {
    title: "Regional Ambition",
    description: "A Nigerian food brand positioned for modern retail, regional trade, and export-linked demand.",
    icon: Globe2,
  },
];

const achievements = [
  "Serving distributors, supermarkets, resellers, households, and export-linked buyers.",
  "Expanding operations across Lagos and South-West Nigeria.",
  "Creating structured market access for women processors and suppliers.",
  "Developing branded, bulk, white-label, and specialty product lines.",
  "Positioning for regional opportunities, including Kenya.",
  "Planning toward semi-automated processing and long-term plantation integration.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[color:var(--cream-50)]">
      <section className="bg-[color:var(--leaf-900)] text-[color:var(--cream-50)]">
        <div className="mx-auto container-fluid px-4 py-20 md:py-28">
          <div className="max-w-5xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[color:var(--sun-400)]">
              About Roki Palmoil
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Palm oil with the quality, structure, and confidence modern buyers expect.
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-[color:var(--cream-50)]/82">
              Roki Palmoil is building a more reliable palm oil company from Nigeria: one focused on
              clean oil, organized supply, stronger market access, and a product category that deserves
              to be respected locally, regionally, and globally.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto container-fluid px-4">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { label: "Product Standard", value: "Low-FFA", icon: ShieldCheck },
              { label: "Buyer Channels", value: "Retail & Bulk", icon: Store },
              { label: "Supply Model", value: "Structured", icon: Building2 },
              { label: "Community Link", value: "Women Suppliers", icon: Users },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="border border-[color:var(--clay-300)]/60 bg-[color:var(--cream-50)] p-6">
                  <Icon className="mb-5 h-7 w-7 text-[color:var(--leaf-600)]" />
                  <div className="text-2xl font-semibold text-[color:var(--leaf-900)]">{stat.value}</div>
                  <div className="mt-2 text-sm text-[color:var(--bark-900)]/70">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid container-fluid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              The Opportunity
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              A staple product deserves a stronger system.
            </h2>
          </div>
          <div className="space-y-6 text-[color:var(--bark-900)]/78">
            <p>
              Palm oil is essential in millions of African homes and central to rural economies, but
              the category has often been held back by informal supply, inconsistent handling, weak
              storage, adulteration, and unpredictable quality.
            </p>
            <p>
              Roki Palmoil exists to close that gap. We work across sourcing, processing standards,
              storage, packaging, and distribution to give buyers a product they can trust and suppliers
              a more stable path to market.
            </p>
            <p>
              The goal is simple: move African palm oil from an informal commodity into a credible,
              quality-led food product that can compete with confidence in modern retail and regional
              trade.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto container-fluid px-4">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              What Sets Us Apart
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              Built for buyers who care about consistency.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {standards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-[color:var(--clay-300)]/60 p-6">
                  <Icon className="mb-5 h-7 w-7 text-[color:var(--leaf-600)]" />
                  <h3 className="text-lg font-semibold text-[color:var(--leaf-900)]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--bark-900)]/72">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid container-fluid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              People Behind The Product
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              Stronger markets for the people who keep the industry moving.
            </h2>
          </div>
          <div className="space-y-6 text-[color:var(--bark-900)]/78">
            <p>
              Behind every litre of palm oil is a network of processors, suppliers, distributors, and
              traders. Many of them are women working within systems that have not always rewarded
              their effort fairly.
            </p>
            <p>
              As Roki grows, we are creating more structured demand, clearer quality expectations, and
              better market access for the communities that power the value chain.
            </p>
            <div className="border-l-4 border-[color:var(--sun-400)] pl-5">
              <p className="font-medium text-[color:var(--leaf-900)]">Founder note</p>
              <p className="mt-3 text-sm leading-6">
                Roki was founded by Ifeyinwa Ogar, a former commercial banker with over eight years of
                experience supporting SMEs and growing businesses. Her background in business structure
                and enterprise development informs the company's disciplined approach to agribusiness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--mist-100)]/60 py-20">
        <div className="mx-auto container-fluid px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--leaf-600)]">
              Progress So Far
            </p>
            <h2 className="font-display text-3xl font-semibold text-[color:var(--leaf-900)] md:text-5xl">
              Building the brand, the supply base, and the market.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement) => (
              <div key={achievement} className="flex gap-4 bg-white p-5">
                <Handshake className="mt-1 h-5 w-5 flex-shrink-0 text-[color:var(--leaf-600)]" />
                <p className="text-sm leading-6 text-[color:var(--bark-900)]/75">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--leaf-900)] py-16 text-[color:var(--cream-50)]">
        <div className="mx-auto container-fluid px-4 text-center">
          <p className="mx-auto max-w-3xl text-2xl font-display leading-10">
            We are not only selling palm oil. We are helping rebuild how African palm oil is valued,
            trusted, and delivered.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-[color:var(--sun-400)] px-6 py-3 font-medium text-[color:var(--bark-900)] transition-colors hover:bg-[color:var(--sun-400)]/90"
          >
            Work with Roki
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
