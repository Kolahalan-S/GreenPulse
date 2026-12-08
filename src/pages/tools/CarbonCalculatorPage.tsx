import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Info, Leaf, RotateCcw } from 'lucide-react';

export default function CarbonCalculatorPage() {
  const [electricityKwh, setElectricityKwh] = useState(180); // monthly kWh
  const [carKm, setCarKm] = useState(120); // monthly km
  const [twoWheelerKm, setTwoWheelerKm] = useState(200); // monthly km
  const [transitKm, setTransitKm] = useState(150); // monthly km
  const [dietType, setDietType] = useState<'vegan' | 'vegetarian' | 'mixed' | 'highMeat'>('vegetarian');
  const [lpgCylinders, setLpgCylinders] = useState(0.8); // monthly 14.2kg cylinders

  const results = useMemo(() => {
    // Transparent educational emission factors (kg CO2e)
    const elecFactor = 0.71; // CEA India grid average ~0.71 kg CO2/kWh
    const carFactor = 0.17; // Avg petrol car kg CO2/km
    const bikeFactor = 0.05; // Avg two-wheeler kg CO2/km
    const transitFactor = 0.04; // Bus/Metro per passenger-km
    const lpgFactor = 42.5; // ~42.5 kg CO2 per 14.2 kg LPG cylinder

    const dietMonthlyMap = {
      vegan: 75,
      vegetarian: 105,
      mixed: 155,
      highMeat: 220,
    };

    const electricity = electricityKwh * elecFactor;
    const transport = carKm * carFactor + twoWheelerKm * bikeFactor + transitKm * transitFactor;
    const cooking = lpgCylinders * lpgFactor;
    const food = dietMonthlyMap[dietType];

    const totalMonthly = electricity + transport + cooking + food;
    const totalAnnualTonnes = (totalMonthly * 12) / 1000;

    return {
      totalMonthly: Math.round(totalMonthly),
      totalAnnualTonnes: Number(totalAnnualTonnes.toFixed(2)),
      breakdown: [
        { name: 'Electricity', value: Math.round(electricity), color: '#2D6A4F' },
        { name: 'Transport', value: Math.round(transport), color: '#1D6F8A' },
        { name: 'Cooking (LPG)', value: Math.round(cooking), color: '#C86D51' },
        { name: 'Food & Diet', value: Math.round(food), color: '#40916C' },
      ],
    };
  }, [electricityKwh, carKm, twoWheelerKm, transitKm, dietType, lpgCylinders]);

  const reset = () => {
    setElectricityKwh(180);
    setCarKm(120);
    setTwoWheelerKm(200);
    setTransitKm(150);
    setDietType('vegetarian');
    setLpgCylinders(0.8);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Interactive Tool • Educational Estimate
        </span>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#143628]">
          Carbon Footprint Calculator
        </h1>
        <p className="mt-3 text-[#143628]/80">
          Estimate your monthly and annual household &amp; travel carbon footprint. Adjust the
          sliders below to see how everyday choices shape your emissions.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-6 rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-semibold text-[#143628]">
              Your Monthly Activity
            </h2>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52796F] hover:text-[#143628]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset defaults
            </button>
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium">
              <label htmlFor="elec">Household Electricity (kWh / month)</label>
              <span className="font-mono text-[#2D6A4F]">{electricityKwh} kWh</span>
            </div>
            <input
              id="elec"
              type="range"
              min={0}
              max={1000}
              step={10}
              value={electricityKwh}
              onChange={(e) => setElectricityKwh(Number(e.target.value))}
              className="mt-2 w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium">
              <label htmlFor="car">Car Travel (km / month)</label>
              <span className="font-mono text-[#2D6A4F]">{carKm} km</span>
            </div>
            <input
              id="car"
              type="range"
              min={0}
              max={2000}
              step={20}
              value={carKm}
              onChange={(e) => setCarKm(Number(e.target.value))}
              className="mt-2 w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium">
              <label htmlFor="bike">Two-Wheeler Travel (km / month)</label>
              <span className="font-mono text-[#2D6A4F]">{twoWheelerKm} km</span>
            </div>
            <input
              id="bike"
              type="range"
              min={0}
              max={1500}
              step={20}
              value={twoWheelerKm}
              onChange={(e) => setTwoWheelerKm(Number(e.target.value))}
              className="mt-2 w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium">
              <label htmlFor="transit">Public Transit — Bus / Metro (km / month)</label>
              <span className="font-mono text-[#2D6A4F]">{transitKm} km</span>
            </div>
            <input
              id="transit"
              type="range"
              min={0}
              max={1500}
              step={20}
              value={transitKm}
              onChange={(e) => setTransitKm(Number(e.target.value))}
              className="mt-2 w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium">
              <label htmlFor="lpg">LPG Cooking Cylinders (14.2 kg / month)</label>
              <span className="font-mono text-[#2D6A4F]">{lpgCylinders}</span>
            </div>
            <input
              id="lpg"
              type="range"
              min={0}
              max={3}
              step={0.1}
              value={lpgCylinders}
              onChange={(e) => setLpgCylinders(Number(e.target.value))}
              className="mt-2 w-full accent-[#2D6A4F]"
            />
          </div>

          <div>
            <span className="block text-sm font-medium mb-2">Primary Diet Pattern</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  ['vegan', 'Vegan'],
                  ['vegetarian', 'Vegetarian'],
                  ['mixed', 'Mixed'],
                  ['highMeat', 'High Meat'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDietType(key)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold border transition-colors ${
                    dietType === key
                      ? 'bg-[#143628] text-white border-[#143628]'
                      : 'bg-[#F1EDE4] text-[#143628] border-[#D8E2DC] hover:bg-[#E5DFD2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#143628] p-6 sm:p-8 text-[#FAF8F4]">
            <span className="font-mono text-xs uppercase tracking-wider text-[#52B788]">
              Estimated Footprint
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-mono text-4xl font-semibold">
                {results.totalAnnualTonnes}
              </span>
              <span className="text-sm text-[#D8E2DC]">tonnes CO₂e / year</span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#D8E2DC]/80">
              (~{results.totalMonthly} kg CO₂e per month)
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#D8E2DC]/80">
              For context, India’s per-capita average is ~2.0 t CO₂/year, while the global average
              is ~4.7 t CO₂/year (Our World in Data, 2023).
            </p>
          </div>

          <div className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
            <h3 className="font-editorial text-lg font-semibold text-[#143628] mb-4">
              Monthly Breakdown (kg CO₂e)
            </h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={results.breakdown} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                    {results.breakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D8E2DC] bg-[#F1EDE4] p-5 text-xs text-[#143628]/85 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-[#143628]">
              <Info className="h-4 w-4 text-[#2D6A4F]" />
              Methodology &amp; Limitations
            </div>
            <p>
              This is an <strong>educational estimate</strong>, not a scientifically precise audit.
              Factors used: India grid electricity ~0.71 kg CO₂/kWh (CEA), petrol car ~0.17 kg/km,
              two-wheeler ~0.05 kg/km, public transit ~0.04 kg/km, LPG ~42.5 kg/cylinder, and
              standard dietary averages (Poore &amp; Nemecek).
            </p>
            <div className="flex items-center gap-1.5 pt-1 font-medium text-[#2D6A4F]">
              <Leaf className="h-3.5 w-3.5" />
              Tip: Shifting 50% of car trips to metro/bus or adopting LED + efficient cooling cuts
              emissions fastest.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
