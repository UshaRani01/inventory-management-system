import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    stock_quantity: "",
  });

  const loadProducts = () => {
    api.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load products");
      });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async () => {
    try {
      await api.post("/products", form);

      toast.success("Product created successfully");

      setForm({
        name: "",
        sku: "",
        price: "",
        stock_quantity: "",
      });

      loadProducts();

    } catch (err) {
      const message =
        err.response?.data?.detail ||
        "Something went wrong";

      toast.error(message);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);

      toast.success("Product deleted successfully");

      loadProducts();

    } catch (err) {
      toast.error(
        err.response?.data?.detail ||
        "Unable to delete product"
      );
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      product.sku
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1 className="page-title">
        Product Management
      </h1>

      <div className="form-container">

        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          placeholder="SKU"
          value={form.sku}
          onChange={(e) =>
            setForm({
              ...form,
              sku: e.target.value,
            })
          }
        />

        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) =>
            setForm({
              ...form,
              price: e.target.value,
            })
          }
        />

        <input
          placeholder="Stock Quantity"
          type="number"
          value={form.stock_quantity}
          onChange={(e) =>
            setForm({
              ...form,
              stock_quantity: e.target.value,
            })
          }
        />

        <button onClick={handleSubmit}>
          Add Product
        </button>

      </div>

      <div className="form-container">
        <input
          type="text"
          placeholder="🔍 Search by Product Name or SKU..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (
                <tr key={product.id}>

                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>₹ {product.price}</td>
                  <td>{product.stock_quantity}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))

            ) : (

              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  No products found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}