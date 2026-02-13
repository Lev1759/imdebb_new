import { Header } from "@/components/layout/header";
import HomePage from "@/components/layout/LandingSections";
import { SubFooter } from "@/components/layout/sub-footer";

export default async function Home() {
  return (
    <>
      <Header />
      <HomePage />
      <SubFooter />
    </>
  );
}
