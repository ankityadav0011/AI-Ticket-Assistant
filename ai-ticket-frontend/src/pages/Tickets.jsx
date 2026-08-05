import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { SERVER_URL, authHeaders } from "../config/api";

const statusBadge = {
  TODO: "badge-neutral",
  IN_PROGRESS: "badge-warning",
  COMPLETED: "badge-success",
};

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchTickets = async () => {
    setFetching(true);
    try {
      const res = await axios.get(`${SERVER_URL}/tickets`, {
        headers: authHeaders(),
      });
      setTickets(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load tickets");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post(`${SERVER_URL}/tickets`, form, {
        headers: authHeaders(),
      });
      setForm({ title: "", description: "" });
      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-8">
      <form
        onSubmit={handleSubmit}
        className="card bg-base-200 p-6 space-y-3 shadow"
      >
        <h2 className="text-lg font-bold">Create a Ticket</h2>
        {error && <p className="text-error text-sm">{error}</p>}
        <input
          className="input input-bordered w-full"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Describe the issue..."
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Submit Ticket"}
        </button>
      </form>

      <div>
        <h2 className="text-lg font-bold mb-3">Your Tickets</h2>
        {fetching ? (
          <p className="opacity-70">Loading...</p>
        ) : tickets.length === 0 ? (
          <p className="opacity-70">No tickets yet.</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((t) => (
              <Link
                key={t._id}
                to={`/tickets/${t._id}`}
                className="card bg-base-100 border border-base-300 p-4 flex flex-row justify-between items-center hover:shadow-md transition"
              >
                <div>
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-sm opacity-70 line-clamp-1">
                    {t.description}
                  </p>
                </div>
                <span className={`badge ${statusBadge[t.status] || "badge-neutral"}`}>
                  {t.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
