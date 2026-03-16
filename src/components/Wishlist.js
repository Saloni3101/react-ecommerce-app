function Wishlist({ wishlist, removeFromWishlist }) {
  return (
    <div style={{ padding: "40px 80px" }}>
      <h2>Your Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        wishlist.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "15px",
              borderBottom: "1px solid #ddd",
              paddingBottom: "10px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "cover",
                  borderRadius: "5px"
                }}
              />

              <div>
                <p style={{ margin: 0 }}>{item.name}</p>
                <p style={{ margin: 0 }}>₹{item.price}</p>
              </div>
            </div>

            <button
              onClick={() => removeFromWishlist(index)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                cursor: "pointer",
                padding: "5px 10px"
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;