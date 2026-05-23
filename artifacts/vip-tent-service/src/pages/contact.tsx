import { Layout } from "@/components/layout";
import { SiInstagram, SiFacebook, SiTiktok } from "react-icons/si";

export default function Contact() {
  return (
    <Layout>
      <div className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">Contact Us</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to elevate your event? Reach out and let's make it happen.
          </p>
        </div>

        <div className="bg-gray-50 p-10 border border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase tracking-tight">VIP Tent Service</h2>

          {/* Phone */}
          <div className="bg-primary text-white p-8 mb-8 flex items-center gap-6">
            <div className="w-14 h-14 bg-white/20 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-1">Call or Message Us</p>
              <a href="tel:4168756682" className="text-3xl font-extrabold text-white tracking-tight hover:underline" data-testid="link-phone">
                416-875-6682
              </a>
              <p className="text-white/80 text-sm mt-2">The fastest way to reach us!</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* Headquarters */}
            <div className="flex items-start">
              <div className="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 mr-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Headquarters</h3>
                <p className="text-gray-600 font-medium">14 Automatic Road, Unit #39<br />Brampton, ON, L6S 5N5</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start">
              <div className="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 mr-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Email</h3>
                <p className="text-gray-600 font-medium">viptentservice@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Follow Us */}
          <div className="mt-10">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/viptentservice/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
                className="w-12 h-12 bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/viptentservicebrampton/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-facebook"
                className="w-12 h-12 bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@viptentservice"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-tiktok"
                className="w-12 h-12 bg-primary flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
                aria-label="TikTok"
              >
                <SiTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
