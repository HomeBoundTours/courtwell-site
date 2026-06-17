import Hero from "@/components/sections/Hero";
import MarqueeTicker from "@/components/sections/MarqueeTicker";
import TrustBar from "@/components/sections/TrustBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import BuildProcess from "@/components/sections/BuildProcess";
import LifestyleGallery from "@/components/sections/LifestyleGallery";
import QuoteForm from "@/components/QuoteForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <TrustBar />
      <ServicesGrid />
      <BuildProcess />
      <LifestyleGallery />
      <QuoteForm />
    </>
  );
}
