import { useState, useEffect, useCallback } from "react";
import { Layout } from "@/components/layout";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "@assets/20181013_120255_1779568065890.jpg";
import img2 from "@assets/20181013_120528_1779568074047.jpg";
import img3 from "@assets/20200716_160932_1779568083438.jpg";
import img4 from "@assets/20200801_113218_1779568090255.jpg";
import img5 from "@assets/20200804_131805_1779568098497.jpg";
import img6 from "@assets/20210910_130556_1779568109577.jpg";
import img7 from "@assets/20220502_162223_1779568119858.jpg";
import img8 from "@assets/20220521_114412_1779568129655.jpg";
import img9 from "@assets/20220914_223847_1779568139517.jpg";
import img10 from "@assets/20240513_170858_1779568147749.jpg";
import img11 from "@assets/20250813_192823_1779568157088.jpg";
import img12 from "@assets/20250907_004024_1779568166668.jpg";
import img13 from "@assets/20251221_182227_1779568265583.jpg";
import img14 from "@assets/20200814_224626_1779568312988.jpg";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);

  const prev = useCallback(() => {
    setSelected((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, []);

  const next = useCallback(() => {
    setSelected((i) => (i === null ? null : (i + 1) % images.length));
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, close, prev, next]);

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
          {images.map((src, idx) => (
            <button
              key={idx}
              data-testid={`gallery-image-${idx + 1}`}
              onClick={() => setSelected(idx)}
              className="group aspect-[4/3] w-full overflow-hidden bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <img
                src={src}
                alt={`VIP Tent Service event ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={close}
          data-testid="lightbox-overlay"
        >
          {/* Close */}
          <button
            data-testid="button-lightbox-close"
            onClick={close}
            className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 transition-colors rounded-sm z-10"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev */}
          <button
            data-testid="button-lightbox-prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 transition-colors rounded-sm z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selected]}
              alt={`VIP Tent Service event ${selected + 1}`}
              className="w-full h-full max-h-[85vh] object-contain"
            />
            <p className="text-center text-white/60 text-sm mt-3">
              {selected + 1} / {images.length}
            </p>
          </div>

          {/* Next */}
          <button
            data-testid="button-lightbox-next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 transition-colors rounded-sm z-10"
            aria-label="Next"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </Layout>
  );
}
