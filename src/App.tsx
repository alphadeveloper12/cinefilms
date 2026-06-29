import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Showcase } from './components/Showcase'
import { Story } from './components/Story'
import { Stats } from './components/Stats'
import { Team } from './components/Team'
import { CTA } from './components/CTA'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Showcase />
        <Story />
        <Stats />
        <Team />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
