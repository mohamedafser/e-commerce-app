const ProductCard = ({ image, category, title, price, rating }) => (
  <div className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
    <div className="aspect-[4/5] relative overflow-hidden">
      <img
        src={image}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        alt={title}
      />
      <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
        <span className="material-symbols-outlined text-on-surface-variant">
          favorite
        </span>
      </button>
    </div>
    <div className="p-5">
      <span className="text-xs text-on-surface-variant">{category}</span>
      <h4 className="text-base font-bold mt-1 mb-2 group-hover:text-primary transition-colors">
        {title}
      </h4>
      <div className="flex justify-between items-center">
        <span className="text-primary font-bold text-lg">${price}</span>
        <div className="flex gap-0.5 text-tertiary items-center">
          <span className="material-symbols-outlined text-[16px] fill-[1]">
            star
          </span>
          <span className="text-xs font-medium text-on-surface-variant">
            {rating}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default ProductCard;
