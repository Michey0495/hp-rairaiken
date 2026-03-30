import Navigation from "@/components/Navigation";
import Loading from "@/components/Loading";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import Hours from "@/components/Hours";
import Access from "@/components/Access";
import PhoneCTA from "@/components/PhoneCTA";

export default function Home() {
  return (
    <>
      <Loading />
      <Navigation />
      <main>
        <Hero />
        <Concept />
        <Hours />
        <Access />
        <PhoneCTA />
      </main>
      <Footer />
    </>
  );
}
