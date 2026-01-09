import SessionProvider from "@/utils/SessionProvider";
import { getServerSession } from "next-auth";
import { Playfair_Display, PT_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { CartProvider } from '@/context/cart-context';
// import { Header } from '@/components/layout/header';
// import { Footer } from '@/components/layout/footer';
// import { SubFooter } from '@/components/layout/sub-footer';
import { Toaster } from "@/components/ui/sonner"
import { UserActivityProvider } from '@/context/user-activity-context';


const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  weight: '700',
  display: 'swap',
});

const ptSans = PT_Sans({
  subsets: ['latin'],
  variable: '--font-pt-sans',
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'Babakay Global | Online Store',
  description: 'The computer city and one-stop shop for the latest tech products.',
};

export default function RootLayout({
  children
}) {
  const session = getServerSession()
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          playfairDisplay.variable,
          ptSans.variable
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
