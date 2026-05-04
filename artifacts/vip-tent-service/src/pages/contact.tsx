import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  return (
    <Layout>
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 uppercase tracking-tight mb-4">Contact Us</h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to elevate your event? Get in touch with our team to start planning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="bg-gray-50 p-10 border border-gray-200 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase tracking-tight">VIP Tent Service</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 mr-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Headquarters</h3>
                  <p className="text-gray-600 font-medium">100 Premium Event Way<br />Suite 500<br />Metropolis, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 mr-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Phone</h3>
                  <p className="text-gray-600 font-medium">1-800-VIP-TENT<br />(1-800-847-8368)</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 mr-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Email</h3>
                  <p className="text-gray-600 font-medium">bookings@viptentservice.com</p>
                </div>
              </div>
            </div>
            
            {/* Visual map placeholder */}
            <div className="mt-12 bg-gray-200 h-48 w-full border border-gray-300 flex items-center justify-center">
              <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">[ Map Area ]</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 uppercase tracking-tight">Request a Quote</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider text-gray-700">First Name</Label>
                  <Input id="firstName" placeholder="Jane" className="rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider text-gray-700">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" className="rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-700">Email Address</Label>
                  <Input id="email" type="email" placeholder="jane@example.com" className="rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-gray-700">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" className="rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventDate" className="text-xs font-bold uppercase tracking-wider text-gray-700">Estimated Event Date</Label>
                <Input id="eventDate" type="date" className="rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-700">Event Details & Requirements</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your event, location, and guest count..." 
                  className="min-h-[150px] rounded-none border-gray-300 focus-visible:ring-primary focus-visible:border-primary"
                />
              </div>

              <Button type="submit" className="w-full rounded-none bg-primary hover:bg-primary/90 text-white font-bold py-6 uppercase tracking-wider">
                Submit Inquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
