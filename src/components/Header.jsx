
import CartBadge from "../features/cart/CartBadge";

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-green-900 px-6 py-4 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="/" className="text-3xl font-extrabold tracking-tight">
          Isoko<span className="text-yellow-400">.</span>
        </a>

        <div className="flex items-center gap-4">
          <p className="hidden text-sm font-medium sm:block">
            Rwanda's Online Market 🇷🇼
          </p>

          <CartBadge />
        </div>
      </div>
    </header>
  );
}

export default Header;
