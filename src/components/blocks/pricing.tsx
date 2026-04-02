import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  cta: string
}

const tiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for exploring and small projects.",
    features: ["Up to 3 projects", "Basic AI insights", "Community support", "1GB storage"],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "$29",
    description: "Ideal for growing teams and advanced work.",
    features: ["Unlimited projects", "Advanced AI analytics", "Priority support", "50GB storage", "Custom domains"],
    popular: true,
    cta: "Try 14 days free",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Designed for large organizations and scale.",
    features: ["Dedicated infrastructure", "SSO & SAML integration", "24/7 dedicated support", "Unlimited storage", "Advanced security"],
    cta: "Contact Sales",
  },
]

export function Pricing() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 px-4">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">Simple, transparent pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Choose the plan that's right for you. All plans include our core features and dedicated support.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div 
              key={tier.name} 
              className={`relative flex flex-col p-8 rounded-[2.5rem] bg-background/50 border border-primary/10 hover:border-primary/30 transition-all group scale-100 hover:scale-[1.02] shadow-xl glassmorphism ${tier.popular ? 'border-primary/60 scale-[1.05]' : ''}`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                   <Badge className="px-4 py-1.5 uppercase font-bold tracking-widest text-xs bg-primary text-primary-foreground border-none">Most Popular</Badge>
                </div>
              )}
              <div className="mb-8 overflow-hidden">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-muted-foreground">/mo</span>}
                </div>
                <p className="mt-4 text-muted-foreground font-light leading-relaxed h-[3rem]">
                  {tier.description}
                </p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-muted-foreground font-medium text-sm">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                variant={tier.popular ? "default" : "outline"} 
                className={`w-full rounded-2xl h-14 text-lg font-bold transition-all shadow-lg ${tier.popular ? 'bg-primary hover:bg-primary/90' : 'hover:bg-primary/5 hover:border-primary/20 hover:text-primary'}`}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
