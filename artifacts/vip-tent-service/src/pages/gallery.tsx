import { Layout } from "@/components/layout";

const placeholders = Array.from({ length: 14 }, (_, i) => i + 1);

export default function Gallery() {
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

        <div className="grid grid-cols-2 gap-4">
          {placeholders.map((n) => (
            <div
              key={n}
              data-testid={`gallery-image-${n}`}
              className="aspect-[4/3] w-full bg-gray-200 border border-gray-300"
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
