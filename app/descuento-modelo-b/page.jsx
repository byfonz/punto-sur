import NavBar from "@/components/NavBar";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Product from "@/components/sections/Product";
import SectionCTA from "@/components/sections/SectionCTA";
import SectionLocation from "@/components/sections/SectionLocation";
import SectionContact from "@/components/sections/SectionContact";

export default function Page() {
  return (
    <div>
      <div className="hero-wrapper">
        <NavBar />
        <Hero />
      </div>
      <Benefits/>
      <Product/>
      <SectionLocation/>
      <SectionContact/>
    </div>
  );
}
