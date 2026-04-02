import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { type LucideIcon, Zap, Shield, Sparkles, Globe, Cpu, Gauge } from "lucide-react"

interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

const features: Feature[] = [
  {
    title: "Lightning Fast",
    description: "Optimized for speed with real-time updates and ultra-low latency.",
    icon: Zap,
  },
  {
    title: "Enterprise Security",
    description: "Advanced encryption and security protocols to keep your data safe.",
    icon: Shield,
  },
  {
    title: "AI Powered",
    description: "Leverage the latest AI models to automate and enhance your workflow.",
    icon: Sparkles,
  },
  {
    title: "Global Edge",
    description: "Deploy globally with our edge network for minimal latency everywhere.",
    icon: Globe,
  },
  {
    title: "High Performance",
    description: "Built on modern architecture for the most demanding workloads.",
    icon: Cpu,
  },
  {
    title: "Real-time Metrics",
    description: "Insightful analytics and monitoring to track your performance.",
    icon: Gauge,
  },
]

export function FeatureGrid() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to scale</h2>
          <p className="mt-4 text-lg text-muted-foreground">Built for modern teams who demand excellence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-colors group">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
