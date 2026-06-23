const CategoryItem = ({ icon, label }) => (
  <div key={label} className="flex flex-col items-center gap-3">
    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <p>{label}</p>
  </div>
);

export default CategoryItem;
