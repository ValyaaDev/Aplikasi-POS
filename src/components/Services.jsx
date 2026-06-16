import { useContext, useState } from "react";

import products from "../data/products";
import { CartContext } from "../context/CartContext";

function Services() {

  const { addToCart } = useContext(CartContext);

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="services" id="services">

      <h2>Our Products</h2>

      <input
        type="text"
        placeholder="Search product..."
        className="search-input"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cards">

        {filteredProducts.map((product) => (

          <div className="card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.category}</p>

            <h4>Rp {product.price}</h4>

            <button
              className="buy-btn"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;