import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { type LucideIcon, Rocket, ShoppingCart, Globe, Briefcase } from "lucide-react"

interface UseCase {
  id: string
  title: string
  description: string
  icon: LucideIcon
  details: string
}

const useCases: UseCase[] = [
  {
    id: "startup",
    title: "Startup Acceleration",
    description: "Perfect for scaling startups that need performance and speed.",
    icon: Rocket,
    details: "Automate your workflows and focus on growth while we handle the heavy lifting of infrastructure and scaling.",
  },
  {
    id: "e-commerce",
    title: "Global E-commerce",
    description: "Reliable and high-performance solutions for global stores.",
    icon: ShoppingCart,
    details: "Provide personal experiences for every customer, across any device, anywhere in the world.",
  },
  {
    id: "creative",
    title: "Creative Agencies",
    description: "Unleash creativity with collaborative tools and speed.",
    icon: Globe,
    details: "Work together in real-time with your team and clients, sharing large files instantly with no friction.",
  },
  {
    id: "enterprise",
    title: "Corporate Workflow",
    description: "Enterprise-level security and efficiency for large teams.",
    icon: Briefcase,
    details: "Secure your corporate data with advanced access controls while providing a seamless user experience.",
  },
]

export function UseCases() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary font-mono lowercase">/use-cases</h2>
          <p className="mt-4 text-lg text-muted-foreground italic font-thin">The versatility of our platform adapted for any scale.</p>
        </div>
        <Tabs defaultValue="startup" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-muted/20 border mb-8 h-auto overflow-hidden rounded-xl">
            {useCases.map((useCase) => (
              <TabsTrigger key={useCase.id} value={useCase.id} className="text-sm py-4 data-[state=active]:bg-background/80 data-[state=active]:text-primary transition-all rounded-none">
                <useCase.icon className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{useCase.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {useCases.map((useCase) => (
            <TabsContent key={useCase.id} value={useCase.id} className="transition-all animate-in fade-in-0 duration-500">
              <Card className="bg-background/50 border-primary/5 hover:border-primary/10 transition-all rounded-3xl overflow-hidden glassmorphism">
                <CardHeader className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center mb-6">
                    <useCase.icon className="w-8 h-8 text-primary/80" />
                  </div>
                  <CardTitle className="text-3xl tracking-tight mb-4">{useCase.title}</CardTitle>
                  <CardDescription className="text-xl max-w-2xl leading-relaxed">{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-12">
                   <p className="text-lg text-muted-foreground leading-loose border-l-2 border-primary/20 pl-6 italic">
                     {useCase.details}
                   </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
