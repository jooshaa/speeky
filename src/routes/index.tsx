import { createFileRoute } from "@tanstack/react-router"
import { GLSLHills } from "@/components/ui/glsl-hills"
import { FloatingHeader } from "@/components/ui/floating-header"
import { Features } from "@/components/blocks/features-10"
import { FeatureGrid } from "@/components/blocks/feature-grid"
import { HowItWorks } from "@/components/blocks/how-it-works"
import { UseCases } from "@/components/blocks/use-cases"
import { DemoSection } from "@/components/blocks/demo-section"
import { Pricing } from "@/components/blocks/pricing"
import { FAQ } from "@/components/blocks/faq"
import { Footer } from "@/components/blocks/footer"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden">
      {/* Header Container */}
      <div className="w-full px-4 sticky top-0 z-50 mt-4">
        <FloatingHeader />
      </div>
      
      {/* Hero Section */}
      <div className="relative flex h-[calc(100vh-80px)] w-full flex-col items-center justify-center overflow-hidden">
        <GLSLHills />
        <div className="space-y-6 pointer-events-none z-10 text-center absolute">
          <h1 className="font-semibold text-7xl lg:text-9xl whitespace-pre-wrap tracking-tighter">
            <span className="italic text-6xl lg:text-8xl font-thin text-primary/80">Designs That Speak <br/> </span>
            Louder Than Words
          </h1>
          <p className="text-sm lg:text-lg text-primary/60 max-w-lg mx-auto px-4 font-light">
            We craft stunning visuals and user-friendly experiences that <br className="hidden md:block" /> help your brand stand out and connect with your audience.
          </p>
        </div> 
      </div>

      {/* Main Content Sections */}
      <div className="w-full z-10 relative bg-background/50 backdrop-blur-[2px]">
        {/* Core Features Grid */}
        <FeatureGrid />
        
        {/* Step-by-Step Guide */}
        <HowItWorks />
        
        {/* Detailed Features Illustration */}
        <Features />
        
        {/* Versatile Use Cases */}
        <UseCases />
        
        {/* Interactive/Visual Demo */}
        <DemoSection />
        
        {/* Transparent Pricing tiers */}
        <Pricing />
        
        {/* Frequently Asked Questions */}
        <FAQ />
        
        {/* Final Footer */}
        <Footer />
      </div>

      {/* Persistent Global background texture */}
      <div
        aria-hidden="true"
        className={cn(
          'fixed inset-0 -z-20 size-full pointer-events-none opacity-40',
          'bg-[radial-gradient(hsl(var(--foreground)/0.1)_1.5px,transparent_1.5px)]',
          'bg-[size:24px_24px]',
        )}
      />
      
      {/* Dynamic Glows for depth */}
      <div className="fixed top-1/4 left-1/4 w-[60rem] h-[60rem] bg-primary/5 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[60rem] h-[60rem] bg-blue-500/5 rounded-full blur-[160px] -z-10 pointer-events-none" />
    </div>
  )
}
