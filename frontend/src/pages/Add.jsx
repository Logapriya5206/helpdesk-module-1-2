import { useState, useEffect } from "react";

export default function AddUser({
  onSave,
  onClose,
  editData,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  // Load edit data
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  // Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Save
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Fill all fields");
      return;
    }

    const user = {
      ...form,
      id: editData ? form.id : Date.now(),
    };

    onSave(user);
  };

  return (
    <div style={styles.modal}>
      <div style={styles.box}>
        <h2>{editData ? "Edit User" : "Add User"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={styles.input}
          >
            <option>User</option>
            <option>Admin</option>
            <option>Manager</option>
          </select>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={styles.input}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button style={styles.saveBtn}>
            {editData ? "Update" : "Save"}
          </button>

          <button
            type="button"
            style={styles.cancelBtn}
            onClick={onClose}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

/* Styles */

const styles = {
  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    background: "#020b28",
    padding: "25px",
    borderRadius: "10px",
    width: "350px",
    color: "white",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "none",
  },

  saveBtn: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    border: "none",
    color: "white",
    borderRadius: "6px",
    marginTop: "10px",
  },

  cancelBtn: {
    width: "100%",
    padding: "10px",
    background: "#444",
    border: "none",
    color: "white",
    borderRadius: "6px",
    marginTop: "8px",
  },
};
