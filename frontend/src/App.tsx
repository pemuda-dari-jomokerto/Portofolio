
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Pricing from './components/sections/Pricing';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Testimonials from './components/sections/Testimonials';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
