export default function TopNavBar() {
  return (
    <header className="sticky top-0 z-50 bg-surface shadow-[0px_4px_20px_rgba(0,0,0,0.05)]">
      <div className="max-w-[1280px] mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-12">
          <a className="text-2xl font-bold text-primary uppercase" href="#">
            LUXE
          </a>

          <nav className="hidden md:flex gap-8">
            <a className="text-primary border-b-2 border-primary pb-1" href="#">
              Shop
            </a>
            <a className="text-gray-500 hover:text-primary" href="#">
              Categories
            </a>
            <a className="text-gray-500 hover:text-primary" href="#">
              Become a Seller
            </a>
            <a className="text-gray-500 hover:text-primary" href="#">
              Blog
            </a>
            <a className="text-gray-500 hover:text-primary" href="#">
              Contact
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <input
            className="hidden lg:block bg-gray-100 rounded-full px-4 py-2 w-64"
            placeholder="Search LUXE..."
          />

          <button>♡</button>
          <button>🛍</button>
          <button>👤</button>
          <button>🌙</button>
        </div>
      </div>
    </header>
  );
}
