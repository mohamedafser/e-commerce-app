import React from "react";
import Hero from "./Hero";
import CategoryItem from "../../components/CategoryItem";
import ProductCard from "../../components/ProductCardNew";
import FeaturedProducts from "./FeaturedProducts";

const Homepage = () => {
  return (
    <main>
      <Hero />

      {/* Categories Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-[1280px] mx-auto px-12">
          <h2 className="text-3xl font-bold mb-10">Browse Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <CategoryItem icon="chair" label="Furniture" />
            <CategoryItem icon="devices" label="Tech" />
            <CategoryItem icon="apparel" label="Fashion" />
            <CategoryItem icon="watch" label="Accessories" />
            <CategoryItem icon="home_app_logo" label="Kitchen" />
            <CategoryItem icon="palette" label="Art" />
          </div>
        </div>
      </section>
      <FeaturedProducts />

      {/* Best Sellers */}
      <section className="py-16  bg-[#F5F2FFFF]">
        <div className="max-w-[1280px] mx-auto px-12">
          <h2 className="text-3xl font-bold mb-10">Best Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProductCard
              image="https://m.media-amazon.com/images/I/61doR3ManuL._SX425_.jpg"
              category="Lifestyle"
              title="Nomad Leather Backpack"
              price="320.00"
              rating="4.9"
            />
            {/* Add more cards here */}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Homepage;
