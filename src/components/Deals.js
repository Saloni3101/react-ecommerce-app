
import headphone from "./headphone.jpg";
import shoes from "./shoes.jpg";

function Deals() {
  const products = [
    {
      id: 1,
      name: "Smart Watch",
      price: "₹2999",
      image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d"
    },
    {
      id: 2,
      name: "Headphones",
      price: "₹1499",
      image: headphone
    },
    {
      id: 3,
      name: "Sneakers",
      price: "₹3999",
      image: shoes
    },
    {
      id: 4,
      name: "Backpack",
      price: "₹1999",
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
    }
  ];

  return (
    <div className="deals">
      <h2>Deals For You</h2>

      <div className="deal-cards">
        {products.map((item) => (
          <div key={item.id} className="deal-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Deals;