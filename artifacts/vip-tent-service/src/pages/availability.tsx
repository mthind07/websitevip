import { Layout } from "@/components/layout";
import { Armchair, Table2, Tent, Package, Sparkles, Layers } from "lucide-react";

const specializations = [
  {
    icon: Armchair,
    title: "Chairs",
    desc: "We have the best quality chairs.",
  },
  {
    icon: Table2,
    title: "Tables",
    desc: "Tables of all designs are available.",
  },
  {
    icon: Tent,
    title: "Tents",
    desc: "Available in all colors and designs.",
  },
  {
    icon: Package,
    title: "Accessories",
    desc: "Enough items are there for occasions.",
  },
  {
    icon: Sparkles,
    title: "Decorative Items",
    desc: "Make your function look attractive.",
  },
  {
    icon: Layers,
    title: "Table Cloth",
    desc: "Table cloths can also be accessed.",
  },
];

const eventTypes = [
  {
    label: "Birthdays",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop&auto=format",
  },
  {
    label: "Weddings",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop&auto=format",
  },
  {
    label: "Religious Functions",
    img: "https://images.unsplash.com/photo-1609862726744-b7aa5e9b6d9e?w=600&h=400&fit=crop&auto=format",
  },
  {
    label: "Retirements",
    img: "https://images.unsplash.com/photo-1511578194003-00c80e42dc9b?w=600&h=400&fit=crop&auto=format",
  },
];

export default function Availability() {
  return (
    <Layout>
      <div className="py-20 w-full">

        {/* Our Specialization */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="mb-12">
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-3">Our Specialization</h1>
            <div className="w-24 h-1 bg-primary mb-6"></div>
            <p className="text-gray-600 font-medium">
              <strong>End of season:</strong> used rental items are available for <strong>SALE</strong>.<br />
              Contact us if you are looking to purchase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {specializations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-5" data-testid={`specialization-${idx}`}>
                  <div className="w-14 h-14 flex items-center justify-center shrink-0 bg-blue-50 rounded-sm">
                    <Icon className="w-7 h-7 text-blue-600" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mb-24" />

        {/* Events We Serve */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">We Encompass Every Celebration</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-xl mx-auto text-lg">
              From birthdays to weddings, religious functions to retirements — no occasion is too big or too small.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventTypes.map((ev, idx) => (
              <div key={idx} className="group relative overflow-hidden shadow-sm border border-gray-200" data-testid={`event-type-${idx}`}>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={ev.img}
                    alt={ev.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="bg-white border-t-2 border-primary p-4 text-center">
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">{ev.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}
