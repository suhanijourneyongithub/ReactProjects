import { useState } from 'react'
import data from './data.json'
import './App.css'

function App() {
  const [user, setUser] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("");

  function deleteUser(id) {
    let updatedUsers = user.filter(u => id !== u.id);
    setUser(updatedUsers);
  }

  function editUser(id) {
    const selectedUser = user.find(u => u.id === id);
    setEditId(id);
    setEditName(selectedUser.name);
    setEditRole(selectedUser.role);
    setShowForm(true);
  }

  function saveUser() {
    const updatedUsers = user.map(u =>
      u.id === editId ? { ...u, name: editName, role: editRole } : u
    );
    setUser(updatedUsers);
    setShowForm(false);
  }

  return (
    <>
      <div className="user-container">
        {user.map((d) => {
          return (
            <div key={d.id} className="user-card">
              <img src={d.avatar} alt={d.name} />
              <h1>{d.name}</h1>
              <p>{d.role}</p>
              <div className="button-group">
                <button onClick={() => editUser(d.id)} className="edit-btn">Edit</button>
                <button onClick={() => deleteUser(d.id)} className="delete-btn">Delete</button>
              </div>
            </div>
          )
        })}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit User</h2>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
            />
            <input
              type="text"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              placeholder="Role"
            />
            <div className="modal-buttons">
              <button onClick={saveUser} className="save-btn">Save</button>
              <button onClick={() => setShowForm(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
