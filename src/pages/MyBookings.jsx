import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

function MyBookings() {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get the logged-in user's ID
    const userId = localStorage.getItem("userId");

    useEffect(() => {

        // Check whether user is logged in
        if (!userId) {

            setError("Please login to view your bookings.");
            setLoading(false);

            return;
        }

        // Load bookings for logged-in user
        API.get(`/bookings/user/${userId}`)
            .then((response) => {

                console.log(
                    "Logged-in User ID:",
                    userId
                );

                console.log(
                    "Bookings:",
                    response.data
                );

                setBookings(response.data);
                setLoading(false);

            })
            .catch((error) => {

                console.error(
                    "Error loading bookings:",
                    error
                );

                setError(
                    "Unable to load your bookings."
                );

                setLoading(false);

            });

    }, [userId]);


    return (

        <div className="booking-page">

            <div className="booking-container">

                <h1>
                    🎟️ My Bookings
                </h1>


                {/* Back to TicketHub */}

                <button
                    type="button"
                    onClick={() => navigate("/home")}
                >
                    🏠 Back to TicketHub
                </button>


                {/* Loading */}

                {loading && (

                    <p>
                        Loading your bookings...
                    </p>

                )}


                {/* Error */}

                {error && (

                    <p className="error">
                        {error}
                    </p>

                )}


                {/* No bookings */}

                {!loading &&
                    !error &&
                    bookings.length === 0 && (

                        <p>
                            You don't have any
                            bookings yet.
                        </p>

                    )}


                {/* Booking list */}

                {!loading &&
                    !error &&
                    bookings.length > 0 && (

                        <div>

                            {bookings.map((booking) => (

                                <div
                                    className="booking-details"
                                    key={booking.id}
                                >

                                    <h2>
                                        Booking #{booking.id}
                                    </h2>


                                    <p>
                                        <strong>
                                            Event ID:
                                        </strong>{" "}
                                        {booking.eventId}
                                    </p>


                                    <p>
                                        <strong>
                                            Seats:
                                        </strong>{" "}
                                        {booking.seatNumbers}
                                    </p>


                                    <p>
                                        <strong>
                                            Total Amount:
                                        </strong>{" "}
                                        ₹{booking.totalAmount}
                                    </p>


                                    <p>
                                        <strong>
                                            Status:
                                        </strong>{" "}
                                        {booking.bookingStatus}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

            </div>

        </div>

    );
}

export default MyBookings;