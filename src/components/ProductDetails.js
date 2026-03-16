import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails({ addToCart, addToWishlist }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <h2 style={{ padding: "40px" }}>Loading product...</h2>;
  }

  return (
    <div style={{ padding: "40px 80px", display: "flex", gap: "40px" }}>
      
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "300px", objectFit: "contain" }}
      />

      <div>
        <h2>{product.title}</h2>

        <p style={{ fontSize: "20px", fontWeight: "bold" }}>
          ₹{Math.round(product.price * 80)}
        </p>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br /><br />

        <button onClick={() => addToWishlist(product)}>
          ❤️ Add to Wishlist
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;