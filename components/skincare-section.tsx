export function SkincareSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4 text-center">
          Cuidados Eficazes, Suaves,
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          e Respaldados por Ciência
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-2xl font-light text-foreground mb-4">
                Cuidados Feitos com Amor e Ciência
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </p>
              <ul className="space-y-2">
                <li className="text-sm text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Ingredientes 100% Naturais
                </li>
                <li className="text-sm text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Dermatologicamente Testado
                </li>
                <li className="text-sm text-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Livre de Parabenos
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>

          {/* Right Image Placeholder */}
          <div className="bg-muted rounded-3xl aspect-square md:aspect-auto md:h-96"></div>
        </div>
      </div>
    </section>
  )
}
