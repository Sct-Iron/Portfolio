import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import { About, Stack, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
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
