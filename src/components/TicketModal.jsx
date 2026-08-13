export default function TicketModal({ booking, movie, seats = [] }) {
  const bookingRef = booking?.id || "TH-PREMIERE";
  const finalSeats = seats.length ? seats : String(booking?.seatNumbers || "").split(",").filter(Boolean);
  const downloadTicket = () => window.print();
  return <section className="ticket-area">
    <div className="ticket-stub-card">
      <div className="ticket-poster" style={{ backgroundImage: `url(${movie?.posterUrl})` }} />
      <div className="ticket-main"><p className="eyebrow">Admit one · TicketHub presents</p><h2>{movie?.title || "Your Premiere"}</h2><p>{movie?.genre || "Cinema experience"} · {movie?.duration || "Feature presentation"}</p><div className="ticket-facts"><span><b>DATE & TIME</b>Tonight · 7:30 PM</span><span><b>HALL</b>IMAX 04</span><span><b>SEATS</b>{finalSeats.join(", ") || "—"}</span><span><b>TOTAL</b>₹{booking?.totalAmount ?? movie?.price ?? "—"}</span></div></div>
      <div className="ticket-code"><div className="barcode" aria-label="Booking barcode" /> <small>REF · {bookingRef}</small></div>
    </div>
    <button className="button button-primary ticket-download" type="button" onClick={downloadTicket}>Download ticket <span>↓</span></button>
  </section>;
}
