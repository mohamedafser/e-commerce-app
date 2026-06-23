export default function FeaturedProducts() {
  return (
    <section className="py-16">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">Featured Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
          <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden bg-gray-200" />
          <div className="md:col-span-2 rounded-3xl bg-gray-200" />
          <div className="rounded-3xl bg-gray-200" />
          <div className="rounded-3xl bg-gray-200" />
        </div>
      </div>
    </section>
  );
}
