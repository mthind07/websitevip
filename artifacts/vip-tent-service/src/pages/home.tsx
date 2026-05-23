import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";
import missionImg from "@assets/20200804_131805_1779568098497.jpg";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-tent.png" 
            alt="Elegant event tent setup" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-md">
            Unforgettable Events Start Here.
          </h1>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-10 text-gray-100 drop-shadow">
            Premium tent rentals and setups for weddings, corporate galas, and extraordinary celebrations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="text-lg px-8 py-6 rounded-none bg-primary text-white hover:bg-primary/90 font-bold border-2 border-primary">
              <Link href="/gallery">View Gallery</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 rounded-none bg-transparent text-white hover:bg-white hover:text-black border-2 border-white font-bold">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
      {/* Two Column Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase tracking-tight">Our Mission</h2>
              <div className="w-20 h-1 bg-primary mb-8"></div>
              <p className="text-2xl font-medium text-gray-600 leading-relaxed mb-6">
                "We deliver excellence at every event — from intimate gatherings to grand celebrations, VIP Tent Service brings your vision to life with premium tent solutions."
              </p>
              <p className="text-lg text-gray-500 leading-relaxed mb-8">
                Since our founding, we have believed that the foundation of any great outdoor event is a spectacular space. We don't just rent tents; we build venues. Our dedicated team of professionals ensures every detail is perfect, so you can focus on making memories.
              </p>
              <Button asChild className="rounded-none bg-gray-900 hover:bg-gray-800 text-white font-bold px-8">
                <Link href="/availability">Explore Availability</Link>
              </Button>
            </div>
            <div className="relative aspect-[4/3] w-full">
              <div className="absolute inset-4 border-2 border-primary z-0 translate-x-4 translate-y-4"></div>
              <img 
                src={missionImg} 
                alt="Beautiful event tent interior" 
                className="relative z-10 w-full h-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
