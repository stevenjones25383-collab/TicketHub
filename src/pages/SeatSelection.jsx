import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

function SeatSelection() {

    const { eventId } = useParams();
    const navigate = useNavigate();

    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load seats from Spring Boot
    useEffect(() => {

        API.get(`/seats/event/${eventId}`)
            .then((response) => {

                console.log("Seats received:", response.data);

                setSeats(response.data);
                setLoading(false);

            })
            .catch((error) => {

                console.error("Seat loading error:", error);

                setError("Unable to load seats.");
                setLoading(false);

            });

    }, [eventId]);


    // Select / unselect seat
    const selectSeat = (seat) => {

        // Don't allow booked seats
        if (seat.status === "BOOKED") {
            return;
        }

        // Remove selected seat
        if (selectedSeats.includes(seat.seatNumber)) {

            setSelectedSeats(
                selectedSeats.filter(
                    (seatNumber) =>
                        seatNumber !== seat.seatNumber
                )
            );

        } else {

            // Add selected seat
            setSelectedSeats([
                ...selectedSeats,
                seat.seatNumber
            ]);

        }
    };


    // Calculate total
    const totalAmount = seats
        .filter((seat) =>
            selectedSeats.includes(seat.seatNumber)
        )
        .reduce(
            (total, seat) =>
                total + Number(seat.price),
            0
        );


    // Continue booking
    const continueBooking = () => {

        if (selectedSeats.length === 0) {

            alert("Please select at least one seat.");

            return;
        }

        navigate("/booking", {

            state: {

                eventId: eventId,

                seatNumbers: selectedSeats,

                totalAmount: totalAmount

            }

        });

    };


    return (

        <div className="seat-selection">

            <h1>Seat Selection</h1>

            <p>
                Select your seats
            </p>


            {/* Loading */}

            {loading && (
                <p>
                    Loading seats...
                </p>
            )}


            {/* Error */}

            {error && (
                <p className="error">
                    {error}
                </p>
            )}


            {/* Seats */}

            {!loading && !error && (

                <div className="seat-grid">

                    {seats.map((seat) => (

                        <button
                            key={seat.id}
                            type="button"
                            onClick={() =>
                                selectSeat(seat)
                            }
                            disabled={
                                seat.status === "BOOKED"
                            }
                            className={

                                seat.status === "BOOKED"

                                    ? "seat booked"

                                    : selectedSeats.includes(
                                        seat.seatNumber
                                    )

                                    ? "seat selected"

                                    : "seat available"

                            }
                        >

                            {seat.seatNumber}

                        </button>

                    ))}

                </div>

            )}


            {/* Booking summary */}

            {selectedSeats.length > 0 && (

                <div className="booking-summary">

                    <h2>
                        Selected Seats
                    </h2>

                    <p>
                        {selectedSeats.join(", ")}
                    </p>

                    <p>
                        Number of Seats:{" "}
                        <strong>
                            {selectedSeats.length}
                        </strong>
                    </p>

                    <p>
                        Total Amount:{" "}
                        <strong>
                            ₹{totalAmount}
                        </strong>
                    </p>

                    <button
                        type="button"
                        onClick={continueBooking}
                    >
                        Continue Booking
                    </button>

                </div>

            )}

        </div>

    );
}

export default SeatSelection;