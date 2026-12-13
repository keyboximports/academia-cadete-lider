import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Facilities from '@/components/sections/Facilities'
import Hero from '@/components/sections/Hero'
import Pricing from '@/components/sections/Pricing'
import Programs from '@/components/sections/Programs'
import Results from '@/components/sections/Results'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Results />
      <Facilities />
      <Pricing />
      <Contact />
    </>
  )
}
