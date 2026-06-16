import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { Link } from "react-router-dom";

function Cart() {

  const {
    cart,
    removeFromCart,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h3>{item.name}</h3>

                <p>Qty: {item.quantity}</p>

                <p>
                  Rp {item.price * item.quantity}
                </p>

              </div>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                Remove
              </button>

            </div>

          ))}

          <h2>Total: Rp {totalPrice}</h2>

          <Link to="/checkout">
            <button className="checkout-btn">
              Checkout
            </button>
          </Link>

        </>
      )}

    </div>
  );
}

export default Cart;