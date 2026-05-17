import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import Conditions from "./components/Conditions";
import Team from "./components/Team";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <Conditions />
      <Team />
      <Process />
      <Testimonials />
      <FAQ />
      <BookingForm />
      <Footer />
    </>
  );
}
