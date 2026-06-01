export default function Home() {
  const menu = [
    {
      name: "Classic Burger",
      price: "R65",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    },
    {
      name: "Double Cheese Burger",
      price: "R85",
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
    },
    {
      name: "Chicken Burger",
      price: "R75",
      image:
        "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800",
    },
    {
      name: "Loaded Fries",
      price: "R45",
      image:
        "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800",
    },
  ];

  return (
    <main className="bg-white text-gray-900">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-orange-600">
            M & F Burger
          </h1>

          <a
            href="https://wa.me/27799645579"
            target="_blank"
            className="bg-orange-600 text-white px-5 py-2 rounded-full hover:bg-orange-700 transition"
          >
            Order Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-6xl font-bold mb-6">
              Fresh Burgers,
              <span className="text-orange-600"> Amazing Taste</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Serving delicious burgers, fries and combos made with
              fresh ingredients every day.
            </p>

            <div className="flex gap-4">
              <a
                href="https://wa.me/27799645579"
                target="_blank"
                className="bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700 transition"
              >
                Order on WhatsApp
              </a>

              <button className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full font-semibold">
                View Menu
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
              alt="Burger"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Fresh Ingredients
              </h3>
              <p>
                Every burger is prepared with fresh quality ingredients.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Fast Delivery
              </h3>
              <p>
                Quick and reliable delivery straight to your door.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow">
              <h3 className="text-2xl font-bold mb-4">
                Affordable Prices
              </h3>
              <p>
                Delicious meals at prices South Africans can afford.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-14">
            Popular Menu
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            {menu.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {item.name}
                  </h3>

                  <p className="text-orange-600 font-bold text-xl mb-4">
                    {item.price}
                  </p>

                  <a
                    href={`https://wa.me/27799645579?text=Hello M & F Burger, I want to order ${item.name}`}
                    target="_blank"
                    className="block text-center bg-orange-600 text-white py-3 rounded-xl"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="py-20 bg-gray-100">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-10">
            Delivery Areas
          </h2>

          <div className="grid md:grid-cols-4 gap-4 text-xl font-semibold">

            <div>Durban</div>
            <div>Phoenix</div>
            <div>Chatsworth</div>
            <div>Pinetown</div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section className="py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-8">
            Contact Us
          </h2>

          <p className="text-xl mb-4">
            Phone: 079 964 5579
          </p>

          <p className="text-xl mb-8">
            WhatsApp Orders Available
          </p>

          <a
            href="https://wa.me/27799645579"
            target="_blank"
            className="bg-green-600 text-white px-10 py-4 rounded-full text-xl font-bold"
          >
            Order via WhatsApp
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <h3 className="text-3xl font-bold text-orange-500 mb-3">
          M & F Burger
        </h3>

        <p>
          Fresh Burgers • Fresh Ingredients • Amazing Taste
        </p>
      </footer>

    </main>
  );
}