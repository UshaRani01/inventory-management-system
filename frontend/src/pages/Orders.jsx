import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Orders() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const loadData = async () => {
    try {
      const customerRes = await api.get("/customers");
      const productRes = await api.get("/products");
      const orderRes = await api.get("/orders");

      setCustomers(customerRes.data);
      setProducts(productRes.data);
      setOrders(orderRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const createOrder = async () => {
    try {
      await api.post("/orders", {
        customer_id: customerId,
        items: [
          {
            product_id: productId,
            quantity: Number(quantity),
          },
        ],
      });

      setSuccess("Order created successfully");
      setError("");

      setCustomerId("");
      setProductId("");
      setQuantity(1);

      loadData();
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        "Something went wrong";

      setError(message);
      setSuccess("");

      console.error(message);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">
        Order Management
      </h1>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      <div className="form-container">
        <select
          value={customerId}
          onChange={(e) =>
            setCustomerId(e.target.value)
          }
        >
          <option value="">
            Select Customer
          </option>

          {customers.map((customer) => (
            <option
              key={customer.id}
              value={customer.id}
            >
              {customer.full_name}
            </option>
          ))}
        </select>

        <select
          value={productId}
          onChange={(e) =>
            setProductId(e.target.value)
          }
        >
          <option value="">
            Select Product
          </option>

          {products.map((product) => (
            <option
              key={product.id}
              value={product.id}
            >
              {product.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
        />

        <button onClick={createOrder}>
          Create Order
        </button>
      </div>

      <div className="table-container">
        <table>
         <thead>
  <tr>
    <th>Customer Name</th>
    <th>Order ID</th>
    <th>Product Name</th>
    <th>Quantity</th>
    <th>Total Amount</th>

  </tr>
</thead>

          <tbody>
  {orders.map((order) => (
    <tr key={`${order.id}-${order.product_name}`}>
      <td>{order.customer_name}</td>
      <td>{order.order_id}</td>
      <td>{order.product_name}</td>
      <td>{order.quantity}</td>
      <td>₹ {order.total_amount}</td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
    </div>
  );
}