import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Facilities from '@/components/sections/Facilities'
import Hero from '@/components/sections/Hero'
import Pricing from '@/components/sections/Pricing'
import Programs from '@/components/sections/Programs'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Pricing />
      <Contact />
    </>
  )
}
