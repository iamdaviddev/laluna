'use client'

import { Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function CommunitySection() {
  return (
    <section className="bg-background py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4 text-center">
          Junte-se aos Milhares
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Que Amam Sua Pele Novamente
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="bg-muted rounded-3xl aspect-square md:aspect-auto md:h-96"></div>

          {/* Right Content */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-2xl font-light text-foreground mb-4">
                Junte-se à Nossa Comunidade!
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Receba dicas e receitas exclusivas.
              </p>
            </div>

            {/* Email Subscribe */}
            <div className="flex flex-col gap-3">
              <Input
                type="email"
                placeholder="Seu email"
                className="rounded-full bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
                Se Inscrever
              </Button>
            </div>

            {/* Testimonial */}
            <div className="bg-secondary rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-foreground mb-4 leading-relaxed">
                "Lorem ipsum dolor sit amet consectetur adipiscing elit. Minha pele nunca se sentiu tão bem!"
              </p>
              <div>
                <p className="text-sm font-medium text-foreground">Maria Silva</p>
                <p className="text-xs text-muted-foreground">Cliente desde 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
