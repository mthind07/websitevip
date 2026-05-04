import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Prices() {
  const packages = [
    {
      name: "Basic",
      guests: "Up to 20 guests",
      price: "$450",
      desc: "Perfect for small backyard gatherings and intimate parties.",
      features: ["10x20 High-Peak Tent", "Standard Lighting", "Professional Setup & Takedown", "Weather Resistant"],
      highlight: false
    },
    {
      name: "Standard",
      guests: "Up to 50 guests",
      price: "$950",
      desc: "Ideal for mid-sized celebrations and outdoor dinners.",
      features: ["20x30 Frame Tent", "Ambient String Lighting", "Sidewalls (Optional)", "Professional Setup & Takedown"],
      highlight: false
    },
    {
      name: "Premium",
      guests: "Up to 100 guests",
      price: "$1,800",
      desc: "The go-to choice for elegant weddings and receptions.",
      features: ["40x40 Pole Tent", "Chandelier Lighting", "Clear Sidewalls included", "Premium Flooring Options", "Dedicated Site Manager"],
      highlight: true
    },
    {
      name: "VIP Elite",
      guests: "200+ guests",
      price: "$3,500+",
      desc: "For grand corporate events and massive gala celebrations.",
      features: ["Custom Clear-Span Structure", "Custom Lighting Design", "Full Climate Control", "Premium Flooring & Staging", "On-site Technician for Event"],
      highlight: false
    }
  ];

  return (
    <Layout>
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">Pricing Packages</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transparent pricing for uncompromising quality. Choose the perfect foundation for your event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {packages.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col bg-white border-2 ${pkg.highlight ? 'border-primary shadow-xl scale-105 z-10' : 'border-gray-200 shadow-sm'} p-8 h-full`}
            >
              {pkg.highlight && (
                <div className="bg-primary text-white text-xs font-bold uppercase tracking-widest text-center py-1 -mt-8 mb-6 mx-auto px-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
              <p className="text-sm text-primary font-bold uppercase tracking-wider mb-6">{pkg.guests}</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-900">{pkg.price}</span>
                <span className="text-gray-500 font-medium"> / event</span>
              </div>
              <p className="text-gray-600 mb-8 text-sm">{pkg.desc}</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <svg className="w-5 h-5 text-primary shrink-0 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild className={`w-full rounded-none font-bold py-6 ${pkg.highlight ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`}>
                <Link href="/contact">Inquire Now</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
