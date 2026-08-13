import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function BookingSuccess() {

    const location = useLocation();
    const navigate = useNavigate();

    const { booking } = location.state || {};

    if (!booking) {
        return (
            <div className="booking-page">

                <h1>No Booking Found</h1>

                <button onClick={() => navigate("/")}>
                    Go Home
                </button>

            </div>
        );
    }

    const seats = booking.seatNumbers
        ? booking.seatNumbers.split(",")
        : [];

    return (
        <div className="booking-page">

            <div className="booking-container">

                <h1>🎉 Booking Confirmed!</h1>

                <p>
                    Your tickets have been booked successfully.
                </p>

                <div className="booking-details">

                    <h2>Booking Details</h2>

                    <p>
                        <strong>Booking ID:</strong>{" "}
                        {booking.id}
                    </p>

                    <p>
                        <strong>User ID:</strong>{" "}
                        {booking.userId}
                    </p>

                    <p>
                        <strong>Event ID:</strong>{" "}
                        {booking.eventId}
                    </p>

                    <p>
                        <strong>Seats:</strong>{" "}
                        {seats.join(", ")}
                    </p>

                    <p>
                        <strong>Number of Seats:</strong>{" "}
                        {seats.length}
                    </p>

                    <p className="booking-total">
                        <strong>Total Amount:</strong>{" "}
                        ₹{booking.totalAmount}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {booking.bookingStatus}
                    </p>

                </div>

                <button onClick={() => navigate("/")}>
                    Back to Home
                </button>

            </div>

        </div>
    );
}

export default BookingSuccess;