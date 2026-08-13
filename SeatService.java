package com.fxec.tickethub.service;

import com.fxec.tickethub.entity.Event;
import com.fxec.tickethub.entity.Seat;
import com.fxec.tickethub.repository.EventRepository;
import com.fxec.tickethub.repository.SeatRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SeatService {

    private final SeatRepository seatRepository;
    private final EventRepository eventRepository;

    public SeatService(
            SeatRepository seatRepository,
            EventRepository eventRepository) {

        this.seatRepository = seatRepository;
        this.eventRepository = eventRepository;
    }

    // Generate seats for an event
    public List<Seat> generateSeats(Long eventId) {

        Event event = eventRepository.findById(eventId).orElse(null);

        if (event == null) {
            return new ArrayList<>();
        }

        // Check whether seats already exist
        List<Seat> existingSeats = seatRepository.findByEventId(eventId);

        if (!existingSeats.isEmpty()) {
            return existingSeats;
        }

        List<Seat> seats = new ArrayList<>();

        int totalSeats = event.getTotalSeats();

        for (int i = 1; i <= totalSeats; i++) {

            Seat seat = new Seat();

            seat.setEventId(eventId);

            // 10 seats per row
            char row = (char) ('A' + ((i - 1) / 10));

            int number = ((i - 1) % 10) + 1;

            seat.setSeatNumber(row + String.valueOf(number));

            seat.setStatus("AVAILABLE");

            seat.setPrice(event.getTicketPrice());

            seats.add(seat);
        }

        return seatRepository.saveAll(seats);
    }

    // Get seats for an event
    public List<Seat> getSeatsByEvent(Long eventId) {

        return seatRepository.findByEventId(eventId);
    }
}