import SessionProvider from "@/utils/SessionProvider";
import { getServerSession } from "next-auth";
import { Playfair_Display, PT_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "@/components/ui/sonner";
import { UserActivityProvider } from "@/context/user-activity-context";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  weight: "700",
  display: "swap",
});

const ptSans = PT_Sans({
  subsets: ["latin"],
  variable: "--font-pt-sans",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: "Immdebb - Your Ultimate Corporate Brand Store",
  description:
    "A trusted corporate branding and printing partner, known for precision, reliability, and premium execution. We support organizations with impactful brand materials, large‑scale print production, corporate souvenirs, and essential utilities.",
};

export default function RootLayout({ children }) {
  const session = getServerSession();
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          playfairDisplay.variable,
          ptSans.variable,
        )}
      >
        <SessionProvider session={session}>
          <UserActivityProvider>
            <CartProvider>
              <div className="relative flex min-h-dvh flex-col bg-background">
                <main className="flex-1 pt-8">{children}</main>
              </div>
              <Toaster />
            </CartProvider>
          </UserActivityProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
