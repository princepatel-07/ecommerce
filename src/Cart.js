import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, Button } from "react-bootstrap";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "./Counter/Cartslice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart || []);
  const dispatch = useDispatch();

  // 🧮 Total Price Calculation
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <h4 className="text-center mt-3">🛒 Your cart is empty</h4>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4 text-center">🛍️ Shopping Cart</h3>

      <Table striped bordered hover responsive>
        <thead>
          <tr className="text-center">
            <th>#</th>
            <th>Image</th>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {cartItems.map((item, index) => (
            <tr key={item.id} className="text-center align-middle">
              <td>{index + 1}</td>

              <td>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width="60"
                  height="60"
                  style={{ objectFit: "cover", borderRadius: "8px" }}
                />
              </td>

              <td>{item.title}</td>
              <td>${item.price.toFixed(2)}</td>

              <td style={{ width: "150px" }}>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => dispatch(decrementQuantity(item.id))}
                  className="me-2"
                >
                  −
                </Button>
                <span>{item.quantity}</span>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => dispatch(incrementQuantity(item.id))}
                  className="ms-2"
                >
                  +
                </Button>
              </td>

              <td>${(item.price * item.quantity).toFixed(2)}</td>

              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="text-start mt-3">
        <h5>
          <strong>Total : </strong> ${totalPrice.toFixed(2)}
        </h5>
      </div>
    </div>
  );
};

export default Cart;