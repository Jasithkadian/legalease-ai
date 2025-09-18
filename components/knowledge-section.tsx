import { Card, CardContent } from "@/components/ui/card"
import { Building2, Plug, Database } from "lucide-react"

export function KnowledgeSection() {
  return (
    <section className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Rapid Research. Grounded Results.
              </h2>
              <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">
                Get accurate, cited answers to complex legal questions. Our AI is trained on comprehensive legal
                databases and provides reliable research with proper citations, ensuring you can trust the results for
                your practice.
              </p>
              <p className="mt-4 text-pretty text-lg leading-8 text-muted-foreground">
                Connect your firm's proprietary data and integrate with third-party legal databases for comprehensive
                research capabilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Your Firm's Data</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Securely connect and search your proprietary legal documents
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors mx-auto mb-4">
                  <Plug className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">3rd Party Integrations</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Connect with Westlaw, LexisNexis, and other legal databases
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer sm:col-span-2">
              <CardContent className="p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors mx-auto mb-4">
                  <Database className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Vault</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Secure document storage with AI-powered bulk analysis capabilities
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
