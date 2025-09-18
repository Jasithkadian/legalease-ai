import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Brain,
  Shield,
  FileText,
  Workflow,
  FileEdit,
  Users,
  Lock,
  Database,
  Zap,
  ShieldCheck,
  Headphones,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Domain-Specific AI Assistant",
    description: "Ask legal questions, analyze documents, and draft faster with professional-grade accuracy.",
  },
  {
    icon: Database,
    title: "Vault: Secure Document Storage & Bulk Analysis",
    description: "Upload, store, and analyze large volumes of legal documents with ease.",
  },
  {
    icon: FileText,
    title: "Knowledge / Research Tool",
    description: "Get reliable answers to complex legal, tax, and regulatory questions — always with citations.",
  },
  {
    icon: Workflow,
    title: "Custom Workflows & Workflow Builder",
    description: "Automate legal tasks with pre-built or custom workflows tailored to your practice.",
  },
  {
    icon: FileEdit,
    title: "Microsoft Word Integration",
    description: "Draft, review, and edit contracts directly in Word with LegalEase AI.",
  },
  {
    icon: Users,
    title: "Solutions for Different Users",
    description: "Tailored experiences for In-House Counsel, Transactional Teams, Litigation, and Innovation Units.",
  },
  {
    icon: Lock,
    title: "Secure Project Workspaces",
    description: "Protected collaborative spaces for managing sensitive legal documents.",
  },
  {
    icon: Shield,
    title: "Multi-Domain Expertise",
    description: "AI trained for law, tax, and regulatory compliance with specialized models.",
  },
  {
    icon: Zap,
    title: "Agentic Automation",
    description: "Workflows that execute multi-step tasks with minimal manual prompting.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security & Privacy",
    description: "User data never used for training. Meets highest enterprise compliance standards.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "White-glove assistance for enterprise clients.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need for legal AI
          </h2>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">
            Comprehensive tools designed specifically for legal professionals
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-6">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
