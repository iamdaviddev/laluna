import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="bg-background py-12 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8 text-foreground">
              Brilhe Naturalmente,
              <br />
              <span className="font-light">Seja Confiante</span>
            </h1>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 md:gap-12 mb-12">
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-3xl font-light text-foreground">250K</span>
                <span className="text-sm text-muted-foreground">Clientes Felizes</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-3xl font-light text-foreground">100%</span>
                <span className="text-sm text-muted-foreground">Ingredientes Naturais</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl md:text-3xl font-light text-foreground">50M</span>
                <span className="text-sm text-muted-foreground">Produtos Vendidos</span>
              </div>
            </div>

            <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
              Descubra Todos
            </Button>
          </div>

          {/* Right Image Placeholder */}
          <div className="relative">
            <div className="bg-muted rounded-3xl aspect-square md:aspect-auto md:h-96"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
