import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

export default function Booking() {
  const { state } = useLocation(); const navigate = useNavigate(); const [booking, setBooking] = useState(false);
  const { eventId, seatNumbers, totalAmount, movie } = state || {};
  if (!eventId || !seatNumbers?.length) return <main className="booking-page"><div className="booking-container"><h1>Booking details</h1><p>No seat selection was found.</p><button onClick={() => navigate("/home")}>Go to TicketHub</button></div></main>;
  const confirmBooking = async () => { const userId = localStorage.getItem("userId"); if (!userId) return navigate("/"); setBooking(true); try { const { data } = await API.post(`/bookings?userId=${userId}&eventId=${eventId}`, seatNumbers); navigate("/booking-confirmation", { state: { booking: data, movie, seats: seatNumbers } }); } catch (error) { alert(error.response?.data?.message || "Unable to confirm your booking."); } finally { setBooking(false); } };
  return <main className="booking-page"><div className="booking-container"><p className="eyebrow">Final act</p><h1>Confirm your booking</h1>{movie && <div className="checkout-movie"><div style={{ backgroundImage: `url(${movie.posterUrl})` }} /><div><p className="eyebrow">Premiere event</p><h2>{movie.title}</h2><p>{movie.genre} · {movie.duration}</p></div></div>}<div className="booking-details"><h2>Booking summary</h2><p><strong>Selected seats:</strong> {seatNumbers.join(", ")}</p><p><strong>Number of seats:</strong> {seatNumbers.length}</p><p className="booking-total"><strong>Total amount:</strong> ₹{totalAmount}</p></div><div className="booking-actions"><button onClick={() => navigate(-1)}>Back to seats</button><button className="button-primary" onClick={confirmBooking} disabled={booking}>{booking ? "Booking…" : "Confirm booking"}</button></div></div></main>;
}
