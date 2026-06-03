import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/dashboard")
      .then((res) => setData(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">
        Dashboard
      </h1>

      <div className="card-container">

        <div className="card">
          <h3>Total Products</h3>
          <h1>{data.total_products}</h1>
        </div>

        <div className="card">
          <h3>Total Customers</h3>
          <h1>{data.total_customers}</h1>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <h1>{data.total_orders}</h1>
        </div>

        <div className="card">
          <h3>Low Stock Products</h3>
          <h1>{data.low_stock_products}</h1>
        </div>

      </div>
    </div>
  );
}