import { Check } from "lucide-react"

interface Step {
  id: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    id: "01",
    title: "Connect Your Data",
    description: "Easily integrate with your existing data sources or platforms.",
  },
  {
    id: "02",
    title: "AI Analysis",
    description: "Our AI models extract meaningful insights and patterns.",
  },
  {
    id: "03",
    title: "Deploy Results",
    description: "Get real-time updates and apply changes instantly.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">Three simple steps to maximize your output.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div key={step.id} className="relative p-8 rounded-2xl bg-background/50 border border-primary/5 hover:border-primary/20 transition-all group">
              <span className="absolute -top-4 -left-4 text-4xl font-black text-primary/10 select-none group-hover:text-primary/20 transition-colors">
                {step.id}
              </span>
              <div className="mt-4 flex items-center gap-2 mb-4 text-primary font-semibold">
                <Check className="w-5 h-5 bg-primary/20 rounded-full p-1" />
                {step.title}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
          {/* Connector lines hidden on mobile */}
          <div className="hidden md:block absolute top-[50%] left-[30%] right-[30%] h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent -z-10" />
        </div>
      </div>
    </section>
  )
}
