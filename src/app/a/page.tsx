import { Loader } from '@/components/landing/loader'
import { ScrollReveal } from '@/components/landing/scroll-reveal'
import { HeroOrbit } from '@/components/studio/hero-orbit'
import { StudioSections } from '@/components/studio/sections'

/** Variant A: the orbit hero in its cream palette. */
export default function LandingPageA() {
  return (
    <div className="studio studio-a relative overflow-x-clip">
      <Loader />
      <ScrollReveal />
      <HeroOrbit />
      <StudioSections />
    </div>
  )
}
