import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { SERVER_URL, authHeaders } from "../config/api";

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await axios.get(`${SERVER_URL}/tickets/${id}`, {
          headers: authHeaders(),
        });
        setTicket(res.data);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load ticket");
      }
    };
    fetchTicket();
  }, [id]);

  if (error) return <p className="text-error p-6">{error}</p>;
  if (!ticket) return <p className="p-6 opacity-70">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Link to="/" className="link link-primary text-sm">
        ← Back to tickets
      </Link>
      <div className="card bg-base-200 p-6 mt-4 space-y-3 shadow">
        <div className="flex justify-between items-start">
          <h1 className="text-xl font-bold">{ticket.title}</h1>
          <span className="badge badge-outline">{ticket.status}</span>
        </div>
        <p className="opacity-80">{ticket.description}</p>

        {ticket.priority && (
          <p className="text-sm">
            <span className="font-semibold">Priority: </span>
            {ticket.priority}
          </p>
        )}

        {ticket.relatedSkills?.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {ticket.relatedSkills.map((s) => (
              <span key={s} className="badge badge-ghost">
                {s}
              </span>
            ))}
          </div>
        )}

        {ticket.helpfulNotes && (
          <div className="bg-base-100 rounded p-3 text-sm whitespace-pre-wrap">
            <p className="font-semibold mb-1">AI Notes for Moderator:</p>
            {ticket.helpfulNotes}
          </div>
        )}

        {ticket.assignedTo?.email && (
          <p className="text-sm opacity-70">
            Assigned to: {ticket.assignedTo.email}
          </p>
        )}
      </div>
    </div>
  );
}
