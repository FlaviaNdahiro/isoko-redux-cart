
import Header from "./components/Header";
import ProductGrid from "./features/products/ProductGrid";
import CartDrawer from "./features/cart/CartDrawer";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <CartDrawer />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10 rounded-3xl bg-green-100 p-8 md:p-12">
          <p className="mb-3 font-semibold uppercase tracking-widest text-green-800">
            Welcome to Isoko
          </p>

          <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Shop local. Shop fresh.
          </h2>

          <p className="max-w-xl text-gray-600">
            Discover everyday groceries and products from our online market.
            Convenient shopping starts here.
          </p>
        </section>

        <section>
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-900">
              Our Products
            </h2>

            <p className="mt-1 text-gray-500">
              Explore products available in our market.
            </p>
          </div>

          <ProductGrid />
        </section>
      </main>

      <footer className="mt-16 bg-green-950 px-6 py-6 text-center text-sm text-white">
        © 2026 Isoko Rwanda. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
