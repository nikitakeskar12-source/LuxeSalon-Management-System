package com.luxesalon.backend.repository;

import com.luxesalon.backend.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    boolean existsByCustomer_Id(Long customerId);
}