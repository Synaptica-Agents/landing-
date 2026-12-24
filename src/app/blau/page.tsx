import { Loader } from '@/components/landing/loader'
import { ScrollReveal } from '@/components/landing/scroll-reveal'
import { HeroSculpture } from '@/components/studio/hero-sculpture'
import { StudioSections } from '@/components/studio/sections'

/** Variant "blau-weiß": the earlier blue-and-white palette, kept for comparison. */
export default function LandingPageBlau() {
  return (
    <div className="studio relative overflow-x-clip">
      <Loader />
      <ScrollReveal />
      <HeroSculpture />
      <StudioSections />
    </div>
  )
}
