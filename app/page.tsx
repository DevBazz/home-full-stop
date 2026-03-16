import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import CardMosaic from "./components/CardMosaic";
import AboutCallout from "./components/AboutCallout";
import Amenities from "./components/Amenities";
import Safety from "./components/Safety";
import AboutUs from "./components/AboutUs";
import DocumentsMarquee from "./components/DocumentsMarquee";
import FAQ from "./components/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <CardMosaic />
      <AboutCallout />
      <Amenities />
      <Safety />
      <AboutUs />
      <DocumentsMarquee />
      <FAQ />
    </main>
  );
}
