import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is there a free trial available?",
    answer: "Yes, we offer a 14-day free trial of our Professional and Enterprise plans. No credit card is required to start your trial.",
  },
  {
    question: "Can I cancel at any time?",
    answer: "Absolutely. You can cancel your subscription at any time from your account settings. You will continue to have access to your plan until the end of your billing cycle.",
  },
  {
    question: "What kind of support is included?",
    answer: "Starter plan includes community support, while Professional plan gives you priority email support. Enterprise customers have access to a dedicated account manager and 24/7 support.",
  },
  {
    question: "Is my data secure?",
    answer: "Security is our top priority. We use industry-standard encryption protocols and conduct regular security audits to ensure your data is always safe and private.",
  },
  {
    question: "Do you offer discounts for educational or non-profit organizations?",
    answer: "Yes, we offer special pricing for educational institutions and non-profit organizations. Please contact our support team to learn more about these options.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 px-6 bg-muted/20 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 px-4">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Find answers to common questions about our platform, pricing, and support policies.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-none rounded-2xl bg-background/50 hover:bg-background transition-all group overflow-hidden border border-primary/5 hover:border-primary/20 shadow-lg px-6">
              <AccordionTrigger className="text-lg font-bold tracking-tight text-left hover:no-underline py-6 group-hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-lg text-muted-foreground leading-relaxed italic border-l-2 border-primary/20 pl-6 pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
