package com.luxesalon.backend.repository;

import com.luxesalon.backend.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Check whether an appointment has an associated payment
    boolean existsByAppointment_Id(Long appointmentId);
}