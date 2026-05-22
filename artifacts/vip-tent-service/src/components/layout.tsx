import { Link, useLocation } from "wouter";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { label: "Introduction", href: "/" },
    { label: "Gallery", href: "/gallery" },
    { label: "Availability", href: "/availability" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col w-full bg-white">
      <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tight shrink-0 transition-opacity hover:opacity-90">
              VIP TENT SERVICE
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-white/80 py-2 border-b-2 ${
                  location === item.href ? "border-white" : "border-transparent"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1 flex flex-col w-full animate-in fade-in duration-500">
        {children}
      </main>
      <footer className="bg-gray-100 border-t border-gray-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500 font-medium">
          &copy; {new Date().getFullYear()} VIP Tent Service. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
