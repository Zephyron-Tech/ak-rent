import Hero from "@/app/_components/home/Hero";
import Benefits from "@/app/_components/home/Benefits";
import GalleryStrip from "@/app/_components/home/GalleryStrip";
import VehicleShowcase from "@/app/_components/home/VehicleShowcase";
import CTASection from "@/app/_components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <GalleryStrip />
      <VehicleShowcase />
      <CTASection />
    </>
  );
}
