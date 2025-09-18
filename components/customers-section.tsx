export function CustomersSection() {
  const customers = [
    "Cravath, Swaine & Moore",
    "Skadden, Arps",
    "Latham & Watkins",
    "Kirkland & Ellis",
    "Sullivan & Cromwell",
    "Wachtell, Lipton",
  ]

  return (
    <section className="py-24 sm:py-32 bg-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Trusted by legal innovators worldwide
          </h2>
          <p className="mt-6 text-pretty text-lg leading-8 text-primary-foreground/80">
            Leading law firms and legal departments rely on LegalEase AI
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-x-8 gap-y-12 sm:max-w-xl sm:grid-cols-2 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {customers.map((customer, index) => (
            <div key={index} className="col-span-1 flex justify-center">
              <div className="h-12 w-full bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground/60 font-medium text-sm">{customer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
