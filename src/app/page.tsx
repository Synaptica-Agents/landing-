import { Loader } from '@/components/landing/loader'
import { ScrollReveal } from '@/components/landing/scroll-reveal'
import { HeroSculpture } from '@/components/studio/hero-sculpture'
import { StudioSections } from '@/components/studio/sections'

/** Homepage: white ground, black or white type, colour only in the animation, logo and pictures. */
export default function LandingPage() {
  return (
    <div className="studio studio-sw relative overflow-x-clip">
      <Loader />
      <ScrollReveal />
      <HeroSculpture mono />
      <StudioSections />
    </div>
  )
}
