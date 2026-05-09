import { Button } from '@/components/ui/button'

export function YourSkinSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image Placeholder */}
          <div className="order-2 md:order-1 flex gap-4">
            <div className="flex-1 bg-muted rounded-3xl aspect-square"></div>
            <div className="flex-1 bg-muted rounded-3xl aspect-square"></div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2 flex flex-col">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-6 leading-tight">
              Sua Pele Merece o Melhor
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>

            <div className="flex gap-4 flex-col sm:flex-row">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
                Começar Agora
              </Button>
              <Button variant="outline" className="rounded-full px-8">
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
