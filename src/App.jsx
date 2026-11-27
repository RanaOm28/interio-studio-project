import About from './components/About'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import Services from './components/Services'

function App() {
  return (
    <main className="w-full min-h-screen scroll-smooth">
      <Hero />
      <Services/>
      <Reviews />
      <About />
    </main>
  )
}

export default App