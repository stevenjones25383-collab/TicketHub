package com.fxec.tickethub.controller;

import com.fxec.tickethub.entity.Booking;
import com.fxec.tickethub.service.BookingService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Book seats
    @PostMapping
    public Booking bookSeats(
            @RequestParam Long userId,
            @RequestParam Long eventId,
            @RequestBody List<String> seatNumbers) {

        return bookingService.bookSeats(
                userId,
                eventId,
                seatNumbers
        );
    }

    // Get booking by ID
    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id) {

        return bookingService.getBookingById(id);
    }

    // Get bookings for event
    @GetMapping("/event/{eventId}")
    public List<Booking> getBookingsByEvent(
            @PathVariable Long eventId) {

        return bookingService.getBookingsByEvent(eventId);
    }

    // Get bookings for user
    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUser(
            @PathVariable Long userId) {

        return bookingService.getBookingsByUser(userId);
    }
}