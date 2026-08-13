import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import SeatSelection from "./pages/SeatSelection";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import Register from "./pages/Register";

function App() {
    return (
       

            <Routes>

                {/* FIRST PAGE */}
                <Route
                    path="/"
                    element={<Login />}
                />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* TICKETHUB HOME */}
                <Route
                    path="/home"
                    element={<Home />}
                />

                {/* SEAT SELECTION */}
                <Route
                    path="/seats/:eventId"
                    element={<SeatSelection />}
                />

                {/* BOOKING */}
                <Route
                    path="/booking"
                    element={<Booking />}
                />

                {/* BOOKING CONFIRMATION */}
                <Route
                    path="/booking-confirmation"
                    element={<BookingConfirmation />}
                />

                {/* MY BOOKINGS */}
                <Route
                    path="/my-bookings"
                    element={<MyBookings />}
                />

                {/* Any invalid URL goes to Login */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>

    );
}

export default App;
