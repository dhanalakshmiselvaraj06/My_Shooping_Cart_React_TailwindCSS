// PageCart.jsx
import React from "react";
import { Link } from "react-router-dom";
import { PayPalButtons } from "@paypal/react-paypal-js";

function PageCart({ cartItems, setCartItems, setCartCount }) {
  // Calculate total number of plants
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate total cost
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  // Increase quantity handler
  const handleIncrement = (id) => {
    const updatedItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updatedItems);
    setCartCount(totalQuantity + 1);
  };

  // Decrease quantity handler
  const handleDecrement = (id) => {
    const updatedItems = cartItems
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0); // Remove if quantity 0
    setCartItems(updatedItems);
    setCartCount(totalQuantity - 1);
  };

  // Delete plant from cart
  const handleDelete = (id) => {
    const itemToRemove = cartItems.find((item) => item.id === id);
    if (!itemToRemove) return;
    const updatedItems = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedItems);
    setCartCount(totalQuantity - itemToRemove.quantity);
  };

  // PayPal createOrder handler
  const createOrder = (data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            value: totalCost.toFixed(2),
          },
        },
      ],
    });
  };

  // PayPal onApprove handler
  const onApprove = (data, actions) => {
    return actions.order.capture().then((details) => {
      alert(`Transaction completed by ${details.payer.name.given_name}`);
      // Clear cart after successful payment
      setCartItems([]);
      setCartCount(0);
    });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-3 border border-green-700 text-left">Plant</th>
                <th className="p-3 border border-green-700 text-right">Unit Price</th>
                <th className="p-3 border border-green-700 text-center">Quantity</th>
                <th className="p-3 border border-green-700 text-right">Subtotal</th>
                <th className="p-3 border border-green-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="border-b border-gray-300">
                  <td className="flex items-center gap-4 p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <span>{item.name}</span>
                  </td>
                  <td className="text-right p-3">${item.price.toFixed(2)}</td>
                  <td className="text-center p-3">
                    <button
                      onClick={() => handleDecrement(item.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                      -
                    </button>
                    <span className="mx-3 font-medium">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrement(item.id)}
                      className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition"
                    >
                      +
                    </button>
                  </td>
                  <td className="text-right p-3">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td className="text-center p-3">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 space-y-2 text-right">
            <p>
              <strong>Total Plants:</strong> {totalQuantity}
            </p>
            <p>
              <strong>Total Cost:</strong> ${totalCost.toFixed(2)}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-end gap-4">
            <PayPalButtons
              createOrder={createOrder}
              onApprove={onApprove}
              style={{ layout: "vertical" }}
            />

            <Link to="/products">
              <button className="px-6 py-3 border border-green-600 text-green-600 rounded hover:bg-green-50 transition">
                Continue Shopping
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default PageCart;
