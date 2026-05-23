import { Layout } from "@/components/layout";
import { Armchair, Tent, Table2, Package, Sparkles, PartyPopper } from "lucide-react";

import layout1 from "@assets/20240513_170534_1779571756183.jpg";
import layout2 from "@assets/20190813_182613_1779571880842.jpg";
import layout3 from "@assets/20240517_151443_1779571893477.jpg";
import layout4 from "@assets/20220619_164506_1779571900477.jpg";

import religiousImg from "@assets/istockphoto-471882104-612x612_1779571911318.jpg";
import retirementImg from "@assets/family-celebratio-retirement-party-outside-700x467_1779571922210.jpg";

const specializations = [
  {
    icon: Tent,
    title: "Tents",
    desc: "From intimate 10×10 setups to massive 40×140 structures, our tent inventory scales to your event. Built for all weather conditions so your celebration never has to pause.",
  },
  {
    icon: Sparkles,
    title: "Decorative Items",
    desc: "Take your event from ordinary to extraordinary. Our decorative inventory is designed to elevate every corner of your function and leave a lasting impression on every guest.",
  },
  {
    icon: Armchair,
    title: "Chairs",
    desc: "Choose from a wide selection of seating options — from fold-up chairs available in a variety of colours to elegant clear chairs. Whatever the occasion calls for, we have the right seat.",
  },
  {
    icon: Package,
    title: "Accessories",
    desc: "The finishing touches make all the difference. We offer carpet and flooring, heaters, fans, and even a mini bar setup to keep your guests comfortable and the party going all night long.",
  },
  {
    icon: Table2,
    title: "Tables",
    desc: "Struggling to decide between round or rectangle? Don't worry — we have them all! Mix and match to create the perfect layout for your space and guest count.",
  },
  {
    icon: PartyPopper,
    title: "Bouncy Castle",
    desc: "There's always fun for everyone! Our bouncy castles bring endless energy and excitement to any event, ensuring the younger guests (and the young at heart) are entertained all day long.",
  },
];

const layoutPhotos = [layout1, layout2, layout3, layout4];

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
    img: religiousImg,
    contain: true,
  },
  {
    label: "Retirements",
    img: retirementImg,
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
            <p className="text-gray-600 text-lg max-w-3xl">
              We are far more than just a tent company. From seating and flooring to decorations and entertainment, we bring everything you need to create an unforgettable event — all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {specializations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-5" data-testid={`specialization-${idx}`}>
                  <div className="w-14 h-14 flex items-center justify-center shrink-0 bg-primary rounded-sm">
                    <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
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

        {/* Our Layouts */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">Our Layouts</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              No two events are the same. We offer a range of flexible tent layouts designed to suit any occasion — from intimate gatherings to grand celebrations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {layoutPhotos.map((src, idx) => (
              <div key={idx} className="aspect-[4/3] w-full overflow-hidden border border-gray-200">
                <img
                  src={src}
                  alt={`Tent layout ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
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
                <div className={`aspect-[4/3] w-full overflow-hidden ${ev.contain ? "bg-white" : ""}`}>
                  <img
                    src={ev.img}
                    alt={ev.label}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${ev.contain ? "object-contain p-2" : "object-cover"}`}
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
