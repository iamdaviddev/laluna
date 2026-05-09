'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Qual é a melhor forma de usar os produtos Laluna?',
      answer: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.'
    },
    {
      question: 'Os produtos são adequados para todos os tipos de pele?',
      answer: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.'
    },
    {
      question: 'Posso retornar um produto se não gostar?',
      answer: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.'
    }
  ]

  return (
    <section className="bg-background py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4 text-center">
          Tem Dúvidas?
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Temos Respostas!
        </p>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-muted/50 transition text-left"
              >
                <span className="text-foreground font-light">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-muted/30 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-secondary rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-light text-foreground mb-4">
            Ainda tem perguntas?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-primary">📞</span>
              <span>Call Center</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="text-primary">✉️</span>
              <span>E-mail Address</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="text-primary">📍</span>
              <span>Our Company Address</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
