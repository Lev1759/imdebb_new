import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SubFooter } from "@/components/layout/sub-footer";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background">
       <Header />
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-lg mx-auto">{children}</div>
      </div>
      <SubFooter />
      <Footer />
    </div>
  );
}
