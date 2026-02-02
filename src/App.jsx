import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-luxury-black min-h-screen text-luxury-white selection:bg-luxury-gold selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Footer />
    </div>
  )
}