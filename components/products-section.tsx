export function ProductsSection() {
  const products = [
    {
      id: 1,
      name: 'Body Butter Core',
      price: '$20',
      description: 'Corpo | Cuidado | Manteiga',
    },
    {
      id: 2,
      name: 'Jar Cream Care',
      price: '$20',
      description: 'Rosto | Cuidado | Creme',
    },
    {
      id: 3,
      name: 'Skincare Tube',
      price: '$20',
      description: 'Rosto | Cuidado | Tubo',
    },
    {
      id: 4,
      name: 'Body Cream Core',
      price: '$20',
      description: 'Corpo | Cuidado | Creme',
    },
    {
      id: 5,
      name: 'Moisturizer',
      price: '$20',
      description: 'Rosto | Cuidado | Hidratante',
    },
    {
      id: 6,
      name: 'Body Perfume',
      price: '$20',
      description: 'Corpo | Cuidado | Perfume',
    },
  ]

  return (
    <section className="bg-secondary py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-foreground mb-4 text-center">
          Descubra Sua Rotina Perfeita de Cuidados com a Pele
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-background rounded-2xl overflow-hidden hover:shadow-lg transition">
              {/* Product Image */}
              <div className="bg-muted aspect-square relative group">
                <button className="absolute top-4 right-4 bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-light text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {product.description}
                </p>
                <p className="text-xl font-light text-foreground">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
