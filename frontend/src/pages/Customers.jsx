import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
  });

  const loadCustomers = () => {
    api.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load customers");
      });
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const addCustomer = async () => {
    try {
      await api.post("/customers", form);

      toast.success("Customer created successfully");

      setForm({
        full_name: "",
        email: "",
        phone: "",
      });

      loadCustomers();

    } catch (err) {
      const message =
        err.response?.data?.detail ||
        "Something went wrong";

      toast.error(message);
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await api.delete(`/customers/${id}`);

      toast.success("Customer deleted successfully");

      loadCustomers();

    } catch (err) {
      toast.error(
        err.response?.data?.detail ||
        "Unable to delete customer"
      );
    }
  };

  return (
    <div className="container">

      <h1 className="page-title">
        Customer Management
      </h1>

      <div className="form-container">

        <input
          placeholder="Full Name"
          value={form.full_name}
          onChange={(e) =>
            setForm({
              ...form,
              full_name: e.target.value,
            })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
        />

        <button onClick={addCustomer}>
          Add Customer
        </button>

      </div>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.full_name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => {
                      setCustomerToDelete(customer.id);
                      setShowDeleteModal(true);
                    }}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Delete Customer</h3>

            <p>
              Are you sure you want to delete this customer?
            </p>

            <div className="modal-buttons">

              <button
                className="cancel-btn"
                onClick={() => {
                  setShowDeleteModal(false);
                  setCustomerToDelete(null);
                }}
              >
                Cancel
              </button>

              <button
                className="delete-btn"
                onClick={() => {
                  deleteCustomer(customerToDelete);
                  setShowDeleteModal(false);
                  setCustomerToDelete(null);
                }}
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}