function Cart({ cart, removeFromCart, addToCart }) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "40px 80px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {
          cart.map((item) => (
            <div
              key={item.id}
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
                  alt={item.title || item.name}
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "contain",
                    borderRadius: "5px"
                  }}
                />

                <div>
                  <p style={{ margin: 0 }}>
                    {item.title || item.name}
                  </p>

                  <p style={{ margin: 0 }}>
                    ₹{item.price} × {item.quantity}
                  </p>

                  {/* Quantity Controls */}
                  <div style={{ marginTop: "5px" }}>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        padding: "3px 8px",
                        marginRight: "5px",
                        cursor: "pointer"
                      }}
                    >
                      −
                    </button>
                    
  

                    <span>{item.quantity}</span>
                    

                    <button
                      onClick={() => addToCart(item)}
                      style={{
                        padding: "3px 8px",
                        marginLeft: "5px",
                        cursor: "pointer"
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          

          <h3 style={{ marginTop: "20px" }}>
            Total: ₹{totalPrice}
          </h3>
        </>
      )}
    </div>
  );
}

export default Cart;