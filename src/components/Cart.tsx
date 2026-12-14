import type { CartItem } from "../types/CartItem.js";

function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
}: {
  cart: CartItem[];
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
}) {

  const cartTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <section className="cart-container">

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <p>Start adding products to your shopping cart!</p>
        </div>
      ) : (
        <>

          <div className="cart-items">

            {cart.map((item) => (
              <article className="cart-item" key={item.id}>

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <p className="cart-item-price">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <div className="cart-item-quantity">
                  <span>Quantity:</span>

                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>

                <p className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  className="remove-item"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </article>
            ))}

          </div>

          <div className="cart-summary">

            <h3>Order Summary</h3>

            <p>
              Total: <strong>${cartTotal.toFixed(2)}</strong>
            </p>

            <button className="checkout-button">
              Proceed to Checkout
            </button>

          </div>

        </>
      )}

    </section>
  );
}

export default Cart;