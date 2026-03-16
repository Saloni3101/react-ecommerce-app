import { Link } from "react-router-dom";

function Categories() {
  const categories = [
    { id: 1, name: "Electronics", value: "electronics" },
    { id: 2, name: "Fashion", value: "women's clothing" },
    { id: 3, name: "Shoes", value: "men's clothing" },
    { id: 4, name: "Accessories", value: "jewelery" },
    { id: 5, name: "Home", value: "electronics" },
    { id: 6, name: "Sports", value: "men's clothing" }
  ];

  return (
    <div className="categories">
      <h2>Shop By Category</h2>

      <div className="category-grid">
        {categories.map((item) => (
          <Link
            key={item.id}
            to={`/products?category=${item.value}`}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div className="category-card">
              <h3>{item.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;