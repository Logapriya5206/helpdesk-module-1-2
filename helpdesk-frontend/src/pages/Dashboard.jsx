import { useState } from "react";
import AddUser from "./Add";

export default function Dashboard() {
  const [users, setUsers] = useState([
    {
      id: Date.now(),
      name: "Theja",
      email: "theja@gmail.com",
      role: "User",
      status: "Active",
    },
  ]);

  const [showAdd, setShowAdd] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");

  // Add User
  const handleAdd = (user) => {
    setUsers([...users, user]);
    setShowAdd(false);
  };

  // Delete
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // Update
  const handleUpdate = (updated) => {
    setUsers(
      users.map((u) => (u.id === updated.id ? updated : u))
    );
    setEditUser(null);
  };

  // Search filter
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={{ color: "#4fa3ff" }}>Helpdesk</h2>
        <p style={styles.menu}>Home</p>
        <p style={styles.menu}>Tickets</p>
        <p style={styles.menuActive}>Users</p>
        <p style={styles.menu}>Logout</p>
      </div>

      {/* Main */}
      <div style={styles.main}>
        <h1>User Management</h1>
        <p style={{ color: "#aaa" }}>Manage system users</p>

        {/* Top Bar */}
        <div style={styles.topBar}>
          <button
            style={styles.addBtn}
            onClick={() => setShowAdd(true)}
          >
            + Add User
          </button>

          <input
            style={styles.search}
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div style={styles.tableBox}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>

                  <td>
                    <span
                      style={{
                        ...styles.badge,
                        background:
                          u.status === "Active"
                            ? "green"
                            : "red",
                      }}
                    >
                      {u.status}
                    </span>
                  </td>

                  <td>
                    {/* View */}
                    <span
                      style={styles.icon}
                      onClick={() => setViewUser(u)}
                    >
                      👁️
                    </span>

                    {/* Edit */}
                    <span
                      style={styles.icon}
                      onClick={() => setEditUser(u)}
                    >
                      ✏️
                    </span>

                    {/* Delete */}
                    <span
                      style={styles.icon}
                      onClick={() => handleDelete(u.id)}
                    >
                      🗑️
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <AddUser
          onSave={handleAdd}
          onClose={() => setShowAdd(false)}
        />
      )}

      {/* Edit Modal */}
      {editUser && (
        <AddUser
          editData={editUser}
          onSave={handleUpdate}
          onClose={() => setEditUser(null)}
        />
      )}

      {/* View Modal */}
      {viewUser && (
        <div style={styles.modal}>
          <div style={styles.modalBox}>
            <h2>User Details</h2>

            <p>Name: {viewUser.name}</p>
            <p>Email: {viewUser.email}</p>
            <p>Role: {viewUser.role}</p>
            <p>Status: {viewUser.status}</p>

            <button
              style={styles.closeBtn}
              onClick={() => setViewUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Styles */

const styles = {
  container: {
  display: "flex",
  width: "100vw",      // Full screen width
  height: "100vh",     // Full screen height
  background: "#020b1c",
  color: "white",
  position: "fixed",  // Force full screen
  top: 0,
  left: 0,
},

  
  sidebar: {
    width: "220px",
    background: "#020817",
    padding: "20px",
  },

  menu: {
    padding: "10px",
    cursor: "pointer",
  },

  menuActive: {
    padding: "10px",
    background: "#2563eb",
    borderRadius: "6px",
  },

  main: {
  flex: 1,
  padding: "30px",
  height: "100vh",
  overflow: "auto",
},


  topBar: {
    display: "flex",
    gap: "15px",
    margin: "20px 0",
  },

  addBtn: {
    background: "#2563eb",
    border: "none",
    color: "white",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  search: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "none",
  },

  tableBox: {
    background: "#020b28",
    borderRadius: "10px",
    padding: "15px",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  badge: {
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
  },

  icon: {
    cursor: "pointer",
    fontSize: "18px",
    margin: "0 5px",
  },

  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    background: "#020b28",
    padding: "25px",
    borderRadius: "10px",
    width: "350px",
  },

  closeBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    border: "none",
    color: "white",
    borderRadius: "6px",
  },
};
