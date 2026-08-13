package com.fxec.tickethub.service;

import com.fxec.tickethub.entity.Booking;
import com.fxec.tickethub.entity.Seat;
import com.fxec.tickethub.repository.BookingRepository;
import com.fxec.tickethub.repository.SeatRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final SeatRepository seatRepository;

    public BookingService(
            BookingRepository bookingRepository,
            SeatRepository seatRepository) {

        this.bookingRepository = bookingRepository;
        this.seatRepository = seatRepository;
    }

    // Book seats
    public Booking bookSeats(
            Long userId,
            Long eventId,
            List<String> seatNumbers) {

        List<Seat> seatsToBook = new ArrayList<>();

        double totalAmount = 0;

        // Check every requested seat
        for (String seatNumber : seatNumbers) {

            List<Seat> eventSeats =
                    seatRepository.findByEventId(eventId);

            Seat selectedSeat = null;

            for (Seat seat : eventSeats) {

                if (seat.getSeatNumber().equals(seatNumber)) {
                    selectedSeat = seat;
                    break;
                }
            }

            // Seat doesn't exist
            if (selectedSeat == null) {
                throw new RuntimeException(
                        "Seat " + seatNumber + " does not exist");
            }

            // Seat already booked
            if (!selectedSeat.getStatus().equals("AVAILABLE")) {
                throw new RuntimeException(
                        "Seat " + seatNumber + " is already booked");
            }

            seatsToBook.add(selectedSeat);

            totalAmount += selectedSeat.getPrice();
        }

        // Change seats to BOOKED
        for (Seat seat : seatsToBook) {
            seat.setStatus("BOOKED");
        }

        seatRepository.saveAll(seatsToBook);

        // Create booking
        Booking booking = new Booking();

        booking.setUserId(userId);
        booking.setEventId(eventId);

        booking.setSeatNumbers(
                String.join(",", seatNumbers)
        );

        booking.setTotalAmount(totalAmount);

        booking.setBookingStatus("CONFIRMED");

        return bookingRepository.save(booking);
    }

    // Get booking by ID
    public Booking getBookingById(Long id) {

        return bookingRepository.findById(id).orElse(null);
    }

    // Get bookings for an event
    public List<Booking> getBookingsByEvent(Long eventId) {

        return bookingRepository.findByEventId(eventId);
    }

    // Get bookings for a user
    public List<Booking> getBookingsByUser(Long userId) {

        return bookingRepository.findByUserId(userId);
    }
}