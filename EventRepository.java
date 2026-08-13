package com.fxec.tickethub.repository;

import com.fxec.tickethub.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, Long> {

}