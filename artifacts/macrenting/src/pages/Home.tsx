import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Machinery } from "@/components/sections/Machinery";
import { Specialists } from "@/components/sections/Specialists";
import { Affiliate } from "@/components/sections/Affiliate";
import { Footer } from "@/components/layout/Footer";
import { AffiliateModal } from "@/components/AffiliateModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Machinery />
      <Specialists />
      <Affiliate />
      <Footer />
      <AffiliateModal />
    </main>
  );
}
