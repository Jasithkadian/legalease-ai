import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Zap, FileOutput } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Upload & Secure",
    description:
      "Securely upload your legal documents to the Vault with enterprise-grade encryption and access controls.",
  },
  {
    icon: Zap,
    title: "Analyze & Automate",
    description:
      "Use AI workflows and the intelligent assistant to analyze documents, research legal questions, and automate routine tasks.",
  },
  {
    icon: FileOutput,
    title: "Draft & Deliver",
    description:
      "Generate drafts, integrate with Microsoft Word, and deliver polished legal documents with confidence.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">How it works</h2>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">
            Three simple steps to transform your legal workflow
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                  <step.icon className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-7">{step.description}</CardDescription>
              </CardContent>

              {/* Step number */}
              <div className="absolute -top-4 -right-4 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                {index + 1}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
