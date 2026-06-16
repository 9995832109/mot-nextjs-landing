import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Subjects from './components/Subjects';
import WhyMOT from './components/WhyMOT';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Subjects />
        <WhyMOT />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
