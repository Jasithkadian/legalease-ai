import { Button } from "@/components/ui/button"

export function Footer() {
  const footerLinks = {
    Platform: ["Features", "Security", "Integrations", "API"],
    Solutions: ["Law Firms", "In-House Counsel", "Litigation", "Transactional"],
    Company: ["About", "Careers", "Contact", "Blog"],
    Resources: ["Documentation", "Help Center", "Community", "Status"],
  }

  return (
    <footer className="bg-primary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-primary-foreground">LegalEase AI</h3>
              <p className="mt-4 text-sm leading-6 text-primary-foreground/80">
                Domain-specific AI for legal professionals. Analyze, draft, and research faster with enterprise-grade
                security and accuracy.
              </p>
            </div>
            <div>
              <Button variant="secondary" size="lg">
                Request a Demo
              </Button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-primary-foreground">Platform</h3>
                <ul className="mt-6 space-y-4">
                  {footerLinks.Platform.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm leading-6 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-primary-foreground">Solutions</h3>
                <ul className="mt-6 space-y-4">
                  {footerLinks.Solutions.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm leading-6 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-primary-foreground">Company</h3>
                <ul className="mt-6 space-y-4">
                  {footerLinks.Company.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm leading-6 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-primary-foreground">Resources</h3>
                <ul className="mt-6 space-y-4">
                  {footerLinks.Resources.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm leading-6 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-primary-foreground/20 pt-8">
          <p className="text-xs leading-5 text-primary-foreground/60">&copy; 2025 LegalEase AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
