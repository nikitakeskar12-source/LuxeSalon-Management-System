
package com.luxesalon.backend.controller;

import com.luxesalon.backend.entity.Appointment;
import com.luxesalon.backend.repository.AppointmentRepository;
import com.luxesalon.backend.repository.CustomerRepository;
import com.luxesalon.backend.repository.ServiceRepository;
import com.luxesalon.backend.repository.StaffRepository;
import com.luxesalon.backend.repository.PaymentRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;
    private final CustomerRepository customerRepository;
    private final ServiceRepository serviceRepository;
    private final StaffRepository staffRepository;
    private final PaymentRepository paymentRepository;

    public AppointmentController(
            AppointmentRepository appointmentRepository,
            CustomerRepository customerRepository,
            ServiceRepository serviceRepository,
            StaffRepository staffRepository,
            PaymentRepository paymentRepository) {

        this.appointmentRepository = appointmentRepository;
        this.customerRepository = customerRepository;
        this.serviceRepository = serviceRepository;
        this.staffRepository = staffRepository;
        this.paymentRepository = paymentRepository;
    }

    // Get all appointments
    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // Add appointment
    @PostMapping
    public ResponseEntity<?> addAppointment(
            @RequestBody Appointment appointment) {

        if (appointment.getCustomer() == null ||
            appointment.getCustomer().getId() == null ||
            appointment.getService() == null ||
            appointment.getService().getId() == null ||
            appointment.getStaff() == null ||
            appointment.getStaff().getId() == null) {

            return ResponseEntity.badRequest()
                    .body("Customer, service and staff are required.");
        }

        var customer = customerRepository.findById(
                appointment.getCustomer().getId());

        var service = serviceRepository.findById(
                appointment.getService().getId());

        var staff = staffRepository.findById(
                appointment.getStaff().getId());

        if (customer.isEmpty() || service.isEmpty() || staff.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Invalid customer, service or staff ID.");
        }

        appointment.setCustomer(customer.get());
        appointment.setService(service.get());
        appointment.setStaff(staff.get());

        return ResponseEntity.ok(
                appointmentRepository.save(appointment));
    }

    // Get appointment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointmentById(
            @PathVariable Long id) {

        return appointmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update appointment
    @PutMapping("/{id}")
    public ResponseEntity<?> updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment appointmentDetails) {

        return appointmentRepository.findById(id)
                .map(existing -> {

                    if (appointmentDetails.getCustomer() == null ||
                        appointmentDetails.getCustomer().getId() == null ||
                        appointmentDetails.getService() == null ||
                        appointmentDetails.getService().getId() == null ||
                        appointmentDetails.getStaff() == null ||
                        appointmentDetails.getStaff().getId() == null) {

                        return ResponseEntity.badRequest()
                                .body("Customer, service and staff are required.");
                    }

                    var customer = customerRepository.findById(
                            appointmentDetails.getCustomer().getId());

                    var service = serviceRepository.findById(
                            appointmentDetails.getService().getId());

                    var staff = staffRepository.findById(
                            appointmentDetails.getStaff().getId());

                    if (customer.isEmpty() ||
                        service.isEmpty() ||
                        staff.isEmpty()) {

                        return ResponseEntity.badRequest()
                                .body("Invalid customer, service or staff ID.");
                    }

                    existing.setCustomer(customer.get());
                    existing.setService(service.get());
                    existing.setStaff(staff.get());
                    existing.setAppointmentDate(
                            appointmentDetails.getAppointmentDate());
                    existing.setAppointmentTime(
                            appointmentDetails.getAppointmentTime());
                    existing.setStatus(appointmentDetails.getStatus());
                    existing.setNotes(appointmentDetails.getNotes());

                    return ResponseEntity.ok(
                            appointmentRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete appointment safely
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAppointment(@PathVariable Long id) {

        if (!appointmentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        if (paymentRepository.existsByAppointment_Id(id)) {
            return ResponseEntity.badRequest()
                    .body("Cannot delete appointment because a payment is linked to it.");
        }

        appointmentRepository.deleteById(id);

        return ResponseEntity.ok("Appointment deleted successfully.");
    }
}
