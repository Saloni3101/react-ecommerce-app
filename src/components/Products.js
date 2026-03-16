import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";

function Products({ addToCart, addToWishlist }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get("category");
  const [category, setCategory] = useState(urlCategory || "all");
  

  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    category === "all" || product.category === category;

  return matchesSearch && matchesCategory;
});
 
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ padding: "40px" }}>Loading products...</h2>;
  }

  return (
    
    <div style={{ padding: "40px 80px" }}>
      <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: "8px",
    width: "300px",
    marginBottom: "20px"
  }}
/>
<div style={{ marginBottom: "20px" }}>
  <button onClick={() => setCategory("all")}>All</button>

  <button onClick={() => setCategory("men's clothing")}>
    Men's Clothing
  </button>

  <button onClick={() => setCategory("women's clothing")}>
    Women's Clothing
  </button>

  <button onClick={() => setCategory("electronics")}>
    Electronics
  </button>

  <button onClick={() => setCategory("jewelery")}>
    Jewelry
  </button>
  
</div>
      <h2>All Products</h2>
      

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              width: "220px",
              textAlign: "center"
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "contain",
                marginBottom: "10px"
              }}
            />

            <h4>{item.title.substring(0, 20)}...</h4>
            <p>₹{Math.round(item.price * 80)}</p>
            {"⭐".repeat(Math.round(item.rating.rate))}

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>

            <button
              onClick={() => addToWishlist(item)}
              style={{ marginTop: "8px" }}
            >
              ❤️ Wishlist
            </button>
            <Link to={`/product/${item.id}`}>
  <h4>{item.title.substring(0, 20)}...</h4>
</Link>
            <Link to={`/product/${item.id}`}>
  <img
    src={item.image}
    alt={item.title}
    style={{
      width: "100%",
      height: "180px",
      objectFit: "contain",
      marginBottom: "10px"
    }}
  />
</Link>
          </div>
          
        ))}
      </div>
    </div>
  );
}

export default Products;