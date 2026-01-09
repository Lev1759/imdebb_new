import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react";

const WhatsAppChatButton = () => {
  return (
    <a
      href="https://wa.me/2347047715456"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-2 lg:right-6 z-50"
    >
      <img
        src="/wa-whatsapp-icon.png"
        alt=""
        className="w-8 h-8 lg:w-12 lg:h-12"
      />
    </a>
  );
};

const categories = [
  { name: "T-shirt", href: "/store?category=t-shirt" },
  { name: "Face cap", href: "/store?category=Face-cap" },
  { name: "Mugs", href: "/store?category=Mugs" },
  { name: "Panners", href: "/store?category=Panners" },
  { name: "Bag", href: "/store?category=Bag" },
  { name: "Accessories", href: "/store?category=Accessories" },
];

export function SubFooter() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3 md:px-6">
        {/* Company Info & Socials */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">Immdebb</h3>
          <p className="text-sm text-primary-foreground/80">
            Corporate branding, printing, souvenirs, and utilities you can trust.
          </p>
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

        {/* Categories */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">Categories</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.name}>
                <Link
                  href={category.href}
                  className="text-primary-foreground/80 hover:text-secondary hover:underline"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/store"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                ...and more
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold">Information</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/legal/privacy-policy"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/legal/terms-of-service"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/legal/return-policy"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                Return Policy
              </Link>
            </li>
            <li>
              <Link
                href="/about-us"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                About Us
              </Link>
            </li>
            {/* <li>
              <Link
                href="#"
                className="text-primary-foreground/80 hover:text-secondary hover:underline"
              >
                Contact Us
              </Link>
            </li> */}
          </ul>
        </div>
      </div>
      <WhatsAppChatButton />
    </div>
  );
}
