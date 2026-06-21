import React from 'react';

export default function ProductCards() {
  const cards = [
    {
      id: 1,
      name: 'Premium Apple',
      description: 'Fresh and juicy apples picked from trusted farms.',
      amount: 120,
      quantity: '1 kg',
      image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 2,
      name: 'Organic Banana',
      description: 'Naturally sweet bananas, perfect for daily nutrition.',
      amount: 60,
      quantity: '1 dozen',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 3,
      name: 'Fresh Orange',
      description: 'Vitamin-rich oranges with bright citrus flavor.',
      amount: 90,
      quantity: '1 kg',
      image: 'data:image/jpeg;base64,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',
    },
    {
      id: 4,
      name: 'Green Grapes',
      description: 'Crisp seedless grapes for snacks, juices, and salads.',
      amount: 140,
      quantity: '500 g',
      image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=700&q=80',
    },
  ];

  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Popular Products</h2>
          <p className="mt-3 text-gray-600">Choose fresh products at the best prices.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div key={card.id} className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <img className="h-52 w-full object-cover" src={card.image} alt={card.name} />

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-gray-900">{card.name}</h3>
                  <span className="rounded-md bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">{card.quantity}</span>
                </div>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-600">{card.description}</p>

                <div className="mt-5 flex items-center justify-between">
                  <p className="text-xl font-bold text-gray-900">₹{card.amount}</p>
                  <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-700">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}