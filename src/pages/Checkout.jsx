import { Link } from "react-router-dom";

function Checkout() {

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <form className="checkout-form">

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="text"
          placeholder="Address"
        />

        <input
          type="text"
          placeholder="Phone Number"
        />

        <select>
          <option>Bank Transfer</option>
          <option>E-Wallet</option>
          <option>COD</option>
        </select>

        <Link to="/success">
          <button type="button">
            Place Order
          </button>
        </Link>

      </form>

    </div>
  );
}

export default Checkout;