import { Facebook, Instagram, Link, Mail, MapPin, MessageCircle, Phone, Twitter } from "lucide-react";

export function Footer() {
 
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-semibold text-white">Immdebb Nigeria Limited</h3>
          <p className="mt-3 text-sm">
            Corporate branding, printing, souvenirs, and utilities you can trust.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="grid">
          <h4 className="font-semibold text-white">Contact</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>
                Area 3, Garki, Abuja,
                Nigeria
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+2348029017001">+2348029017001</a>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <a href="https://wa.me/+2348029017001">Chat with us on WhatsApp</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:info@Immdebb.com">info@Immdebb.com</a>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <Link href="#" className="hover:text-secondary">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-secondary">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-secondary">
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm">
        © {new Date().getFullYear()} Immdebb Limited. All rights reserved.
      </div>
    </footer>
  );
}
