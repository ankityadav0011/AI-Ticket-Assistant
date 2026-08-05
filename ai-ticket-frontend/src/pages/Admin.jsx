import { useEffect, useState } from "react";
import axios from "axios";
import { SERVER_URL, authHeaders } from "../config/api";

const ROLES = ["user", "moderator", "admin"];

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState({});

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/auth/users`, {
        headers: authHeaders(),
      });
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdate = async (email) => {
    const changes = editing[email] || {};
    try {
      await axios.post(
        `${SERVER_URL}/auth/update-user`,
        { email, ...changes },
        { headers: authHeaders() }
      );
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.error || "Update failed");
    }
  };

  const setField = (email, field, value) => {
    setEditing((prev) => ({
      ...prev,
      [email]: { ...prev[email], [field]: value },
    }));
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Admin — Manage Users</h1>
      {error && <p className="text-error mb-3">{error}</p>}
      <div className="space-y-3">
        {users.map((u) => (
          <div
            key={u._id}
            className="card bg-base-200 p-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between"
          >
            <div>
              <p className="font-semibold">{u.email}</p>
              <p className="text-xs opacity-60">Current role: {u.role}</p>
            </div>
            <div className="flex gap-2 items-center">
              <select
                className="select select-bordered select-sm"
                defaultValue={u.role}
                onChange={(e) => setField(u.email, "role", e.target.value)}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <input
                className="input input-bordered input-sm"
                placeholder="skills, comma separated"
                defaultValue={u.skills?.join(", ")}
                onChange={(e) =>
                  setField(
                    u.email,
                    "skills",
                    e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                  )
                }
              />
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleUpdate(u.email)}
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
