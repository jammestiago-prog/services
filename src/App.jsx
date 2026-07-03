import Header from "./components/site/Header";
import Hero from "./components/site/Hero";
import Services from "./components/site/Services";
import About from "./components/site/About";
import Testimonials from "./components/site/Testimonials";
import FAQ from "./components/site/FAQ";
import Contact from "./components/site/Contact";
import Footer from "./components/site/Footer";
import WhatsAppFab from "./components/site/WhatsAppFab";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a" }}>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
