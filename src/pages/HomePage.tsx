import MobileCta from '@/components/MobileCta'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Facilities from '@/components/sections/Facilities'
import Faq from '@/components/sections/Faq'
import Hero from '@/components/sections/Hero'
import Pricing from '@/components/sections/Pricing'
import Programs from '@/components/sections/Programs'
import Steps from '@/components/sections/Steps'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Steps />
      <Facilities />
      <Pricing />
      <Faq />
      <Contact />
      <MobileCta />
    </>
  )
}
