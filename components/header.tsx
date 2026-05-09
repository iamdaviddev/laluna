'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-light text-foreground">
              ◯ Laluna
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground transition">
              Home
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground transition">
              Sobre nós
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground transition">
              Produtos
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground transition">
              Produto
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground transition">
              Artigos
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              Contato
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground">
              Home
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground">
              Sobre nós
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground">
              Produtos
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground">
              Produto
            </a>
            <a href="#" className="text-sm text-foreground hover:text-muted-foreground">
              Artigos
            </a>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
              Contato
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
