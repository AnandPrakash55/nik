import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Quality from "./components/Quality";
import SpecialOffer from "./components/SpecialOffer";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <ProductGrid />
      <Quality />
      <SpecialOffer />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;

