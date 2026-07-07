import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Contact from './component/Contact'
import Footer from './component/Footer'

function App() {
  return (
    <div className="bg-obsidian min-h-screen font-body">
      <Navbar />
      <Hero />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App