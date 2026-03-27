import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const STATUS_OPTIONS = ["Pending", "Confirmed", "In Progress", "Completed", "Cancelled"];

const STATUS_COLORS = {
  "Pending":     "#f59e0b",
  "Confirmed":   "#3b82f6",
  "In Progress": "#8b5cf6",
  "Completed":   "#22c55e",
  "Cancelled":   "#ef4444",
};

function BookingsPage() {
  const { user, isAdmin, isCustomer } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchBookings();
    // eslint-disable-next-line
  }, [user]);

  const fetchBookings = () => {
    setLoading(true);
    const url = isAdmin
      ? "http://localhost:5000/api/bookings"
      : `http://localhost:5000/api/bookings?userId=${user._id}`;

    axios.get(url)
      .then((res) => { setBookings(res.data); setLoading(false); })
      .catch((err) => { console.error(err); setLoading(false); });
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/bookings/${id}/status`, { status });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bookings-page">
      <div className="section-header">
        <h2>{isAdmin ? "All Bookings" : "My Bookings"}</h2>
        <p>{isAdmin ? "Manage and update all service bookings" : "Track the status of your bookings"}</p>
      </div>

      {loading ? (
        <div className="services-loading"><div className="spinner" /></div>
      ) : bookings.length === 0 ? (
        <div className="services-empty">
          <span>📋</span>
          <p>No bookings yet. Book a service from the home page!</p>
        </div>
      ) : (
        <div className="bookings-grid">
          {bookings.map((b, i) => {
            const statusColor = STATUS_COLORS[b.status] || "#8a6070";
            return (
              <div key={b._id} className="booking-card">
                <div className="booking-number">#{i + 1}</div>
                <h5 className="booking-service">{b.serviceName}</h5>
                <div className="booking-details">
                  <p><span>👤</span> {b.userName}</p>
                  {b.flatNo && <p><span>🏢</span> Flat: {b.flatNo}</p>}
                  {b.doorNo && <p><span>🚪</span> Door: {b.doorNo}</p>}
                  {b.date && (
                    <p><span>📅</span> {new Date(b.date).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", year: "numeric"
                    })}</p>
                  )}
                </div>

                {/* Status display */}
                {isAdmin ? (
                  <select
                    className="booking-status-select"
                    value={b.status || "Pending"}
                    onChange={(e) => handleStatusChange(b._id, e.target.value)}
                    style={{ borderColor: statusColor, color: statusColor }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <span
                    className="booking-status"
                    style={{ background: statusColor + "22", color: statusColor, border: `1px solid ${statusColor}` }}
                  >
                    {b.status || "Pending"}
                  </span>
                )}

                {/* Admin delete */}
                {isAdmin && (
                  <button
                    className="btn-admin-delete"
                    onClick={() => handleDelete(b._id)}
                  >
                    🗑 Delete
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default BookingsPage;
