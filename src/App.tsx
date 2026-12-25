import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import BubbleBackground from './components/BubbleBackground'
import { About, Stack, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      <BubbleBackground />
      <Nav />
      <main className="site-main" id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
