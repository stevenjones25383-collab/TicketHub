package com.fxec.tickethub.controller;

import com.fxec.tickethub.entity.Seat;
import com.fxec.tickethub.repository.SeatRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.ArrayList;
@RestController
@RequestMapping("/api/seats")
@CrossOrigin(origins = "http://localhost:5173")
public class SeatController {

    private final SeatRepository seatRepository;

    public SeatController(SeatRepository seatRepository) {
        this.seatRepository = seatRepository;
    }

    @GetMapping("/event/{eventId}")
    public List<Seat> getSeatsByEvent(@PathVariable Long eventId) {

        return seatRepository.findByEventId(eventId);
    }
    @PostMapping("/generate/{eventId}")
    public List<Seat> generateSeats(@PathVariable Long eventId) {

        List<Seat> seats = new ArrayList<>();

        String[] rows = {"A", "B", "C", "D", "E"};

        for (String row : rows) {

            for (int number = 1; number <= 10; number++) {

                Seat seat = new Seat();

                seat.setEventId(eventId);
                seat.setSeatNumber(row + number);
                seat.setStatus("AVAILABLE");
                seat.setPrice(200.0);

                seats.add(seat);
            }
        }

        return seatRepository.saveAll(seats);
    }
}