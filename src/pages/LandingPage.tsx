import { Hero } from "../shared/components/sections/Hero"
import { ProductSelection } from "../shared/components/sections/ProductSelection"
import { HowItWorks } from "../shared/components/sections/HowItWorks"
import { Insights } from "../shared/components/sections/Insights"
import { ReportShowcase } from "../shared/components/sections/ReportShowcase"
import { Security } from "../shared/components/sections/Security"
import { FinalCTA } from "../shared/components/sections/FinalCTA"

export function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Insights />
      <ProductSelection />
      <ReportShowcase />
      <Security />
      <FinalCTA />
    </>
  )
}
