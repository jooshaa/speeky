import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function DemoSection() {
  return (
    <section className="py-20 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16 px-4">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl mb-6">See the magic in action</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Watch how our AI transforms your raw data into stunning visualizations and actionable insights within seconds.
          </p>
        </div>

        <div className="relative group w-full max-w-5xl rounded-[2.5rem] border border-primary/20 bg-primary/5 p-4 md:p-8 backdrop-blur-xl shadow-2xl glassmorphism animate-in fade-in zoom-in duration-1000">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-inner">
             <img 
               src="/assets/dashboard-mockup.png" 
               alt="Dashboard Demo" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Button size="lg" variant="secondary" className="rounded-full px-8 py-8 h-auto flex flex-col gap-2 bg-background/80 blur-none border-primary/20 hover:bg-background">
                  <Play className="w-12 h-12 fill-primary text-primary" />
                  <span className="font-semibold uppercase tracking-widest text-xs">Watch Demo</span>
                </Button>
             </div>
          </div>
          
          {/* Floating elements for aesthetic */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-[80px]" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[80px]" />
        </div>
      </div>
    </section>
  )
}
