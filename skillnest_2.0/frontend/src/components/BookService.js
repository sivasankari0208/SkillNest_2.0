import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// serviceProviderId is passed from ServiceList (from service.providerId)
function BookService({ serviceId, serviceName, serviceProviderId, onBooked }) {
  const { user, isCustomer, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [flatNo, setFlatNo]   = useState("");
  const [doorNo, setDoorNo]   = useState("");
  const [open, setOpen]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!user || (!isCustomer && !isAdmin)) {
    return null;
  }

  const bookService = async () => {
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/bookings/book", {
        serviceId,
        serviceName,
        userName:   user.name,
        userId:     user._id,
        providerId: serviceProviderId || null,  // ← NEW: store which provider owns this service
        flatNo,
        doorNo,
        date: new Date(),
      });

      await axios.patch(`http://localhost:5000/api/services/${serviceId}/increment-bookings`);

      setSuccess(true);
      setFlatNo("");
      setDoorNo("");
      if (onBooked) onBooked();
      setTimeout(() => { setSuccess(false); setOpen(false); }, 2000);
    } catch (err) {
      console.error(err);
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-service-wrap">
      {!open ? (
        <button className="btn-book" onClick={() => setOpen(true)}>
          📅 Book This Service
        </button>
      ) : (
        <div className="book-form">
          {success ? (
            <div className="book-success">✅ Booked Successfully!</div>
          ) : (
            <>
              <input
                type="text"
                placeholder="Flat No"
                className="book-input"
                value={flatNo}
                onChange={(e) => setFlatNo(e.target.value)}
              />
              <input
                type="text"
                placeholder="Door No"
                className="book-input"
                value={doorNo}
                onChange={(e) => setDoorNo(e.target.value)}
              />
              <div className="book-actions">
                <button className="btn-book" onClick={bookService} disabled={loading}>
                  {loading ? "Booking..." : "Confirm Booking"}
                </button>
                <button className="btn-cancel" onClick={() => setOpen(false)}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default BookService;