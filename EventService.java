package com.fxec.tickethub.service;

import com.fxec.tickethub.entity.Event;
import com.fxec.tickethub.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    // Create an event
    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    // Get all events
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // Get event by ID
    public Optional<Event> getEventById(Long id) {
        return eventRepository.findById(id);
    }

    // Update event
    public Event updateEvent(Long id, Event updatedEvent) {

        Optional<Event> existingEvent = eventRepository.findById(id);

        if (existingEvent.isPresent()) {

            Event event = existingEvent.get();

            event.setName(updatedEvent.getName());
            event.setLocation(updatedEvent.getLocation());
            event.setEventDate(updatedEvent.getEventDate());
            event.setEventTime(updatedEvent.getEventTime());
            event.setTicketPrice(updatedEvent.getTicketPrice());
            event.setTotalSeats(updatedEvent.getTotalSeats());

            return eventRepository.save(event);
        }

        return null;
    }

    // Delete event
    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }
}