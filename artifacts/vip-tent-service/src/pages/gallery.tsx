import { Layout } from "@/components/layout";

export default function Gallery() {
  const images = [
    { src: "/gallery-1.png", title: "Wedding Intimacy", desc: "Elegant white draped fabric with chandeliers" },
    { src: "/gallery-2.png", title: "Corporate Marquee", desc: "Large white tent with red carpet entrance" },
    { src: "/gallery-3.png", title: "Twilight Celebration", desc: "Party tent glowing at dusk with string lights" },
    { src: "/gallery-4.png", title: "Banquet Outdoors", desc: "Long tables with elegant red chairs" },
    { src: "/gallery-5.png", title: "Backyard Canopy", desc: "Intimate white canopy for private parties" },
    { src: "/gallery-6.png", title: "VIP Grand Pavilion", desc: "Massive premium event complex" }
  ];

  return (
    <Layout>
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">Gallery</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our diverse portfolio of stunning setups tailored for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="group relative aspect-[4/3] overflow-hidden bg-gray-100 cursor-pointer shadow-md border border-gray-200">
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold mb-1">{img.title}</h3>
                <p className="text-gray-200 text-sm font-medium">{img.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
