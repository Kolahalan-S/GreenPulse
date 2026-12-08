const SPECIES_CARDS = [
  {
    name: 'Bengal Tiger (Panthera tigris tigris)',
    status: 'Endangered (IUCN)',
    habitat: 'Mangroves, dry & moist deciduous forests of India',
    story: 'Project Tiger helped India’s wild tiger population recover to 3,682 individuals (NTCA 2022 census).',
  },
  {
    name: 'Great Indian Bustard (Ardeotis nigriceps)',
    status: 'Critically Endangered (IUCN)',
    habitat: 'Arid grasslands of Rajasthan & Gujarat',
    story: 'Fewer than 150 individuals remain; conservation focuses on grassland protection and underground powerlines.',
  },
  {
    name: 'Olive Ridley Turtle (Lepidochelys olivacea)',
    status: 'Vulnerable (IUCN)',
    habitat: 'Coastal waters & mass nesting beaches (Gahirmatha, Odisha)',
    story: 'Community-led beach patrols and Turtle Excluder Devices (TEDs) protect arribada nesting.',
  },
];

export default function BiodiversityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#40916C]">
          Topic 05 • Ecosystems &amp; Life
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Biodiversity &amp; Wildlife Conservation
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Biodiversity underpins food security, clean water, and climate resilience. Protecting
          habitats and restoring degraded ecosystems can reverse species decline.
        </p>
      </header>

      <section>
        <h2 className="font-editorial text-2xl font-semibold text-[#143628] mb-5">
          Species Spotlight &amp; Conservation Status
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SPECIES_CARDS.map((s) => (
            <div key={s.name} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#C86D51]">
                {s.status}
              </span>
              <h3 className="mt-2 font-editorial text-lg font-semibold text-[#143628]">{s.name}</h3>
              <p className="mt-2 text-xs text-[#52796F]">
                <strong>Habitat:</strong> {s.habitat}
              </p>
              <p className="mt-3 text-sm text-[#143628]/80">{s.story}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
          Ecosystem Restoration Success: Chilika Lake
        </h2>
        <p className="mt-2 text-sm text-[#143628]/80 leading-relaxed">
          In Odisha, siltation once choked Chilika Lake’s connection to the Bay of Bengal,
          threatening Irrawaddy dolphins and local fisheries. Hydrological restoration in 2000
          reopened the lake mouth, reviving biodiversity and earning removal from the Ramsar
          Montreux Record of threatened wetlands.
        </p>
      </section>
    </div>
  );
}
