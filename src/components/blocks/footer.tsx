import { Separator } from "@/components/ui/separator"
import { Grid2x2Plus, Code, Send, Briefcase, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 px-6 bg-background relative overflow-hidden border-t border-primary/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6 group cursor-pointer hover:scale-[1.02] transition-transform">
             <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                <Grid2x2Plus className="w-6 h-6 text-primary" />
             </div>
             <span className="text-2xl font-black font-mono tracking-tighter">SPEEKY</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed font-light italic">
            Building the future of AI-driven data visualization and real-time insights for teams who care about excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 col-span-1 md:col-span-3 gap-8">
            <div className="flex flex-col gap-4">
               <h4 className="font-bold text-xs uppercase tracking-widest text-primary mb-2">Product</h4>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Features</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Pricing</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Enterprise</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Security</a>
            </div>
            <div className="flex flex-col gap-4">
               <h4 className="font-bold text-xs uppercase tracking-widest text-primary mb-2">Company</h4>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">About</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Contact</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Legal</a>
               <a href="#" className="text-muted-foreground text-sm hover:text-primary transition-colors font-medium">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-4">
               <h4 className="font-bold text-xs uppercase tracking-widest text-primary mb-2">Social</h4>
               <a href="#" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors font-medium">
                  <Send className="w-4 h-4" /> Twitter
               </a>
               <a href="#" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors font-medium">
                  <Code className="w-4 h-4" /> Github
               </a>
               <a href="#" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors font-medium">
                  <Briefcase className="w-4 h-4" /> LinkedIn
               </a>
               <a href="#" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors font-medium">
                   <Mail className="w-4 h-4" /> Email
               </a>
            </div>
        </div>
      </div>
      
      <Separator className="bg-primary/5 mx-auto max-w-7xl mb-12" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-muted-foreground text-xs font-mono lowercase tracking-wider">
         <div className="flex gap-4">
            <span className="font-light italic">&copy; {currentYear} Speeky Labs, Inc.</span>
            <span className="hidden md:inline">Built with precision. Developed for speed.</span>
         </div>
         <div className="flex gap-6 group">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
         </div>
      </div>
      
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
    </footer>
  )
}
