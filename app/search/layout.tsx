// import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SubFooter } from "@/components/layout/sub-footer";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      {children}
      <SubFooter />
      {/* <Footer /> */}
    </div>
  );
}