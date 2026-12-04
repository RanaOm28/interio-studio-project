import About from './components/About'
import DesignProcess from './components/DesignProcess'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Footer from './components/Footer'
import FAQ from './components/FAQ'

function App() {
  return (
    <main className="w-full min-h-screen scroll-smooth">
      <Hero />
      <Services />
      <WhyChooseUs />
      <DesignProcess />
      <Reviews />
      <About />
      <FAQ />
      <Footer />
    </main>
  )
}

export default App