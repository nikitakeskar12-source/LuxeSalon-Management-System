package com.luxesalon.backend.controller;

import com.luxesalon.backend.entity.Customer;
import com.luxesalon.backend.repository.CustomerRepository;
import com.luxesalon.backend.repository.AppointmentRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    private final CustomerRepository customerRepository;
    private final AppointmentRepository appointmentRepository;

    public CustomerController(
            CustomerRepository customerRepository,
            AppointmentRepository appointmentRepository) {

        this.customerRepository = customerRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {
        return customerRepository.save(customer);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        return customerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(
            @PathVariable Long id,
            @RequestBody Customer updatedCustomer) {

        return customerRepository.findById(id)
                .map(customer -> {
                    customer.setName(updatedCustomer.getName());
                    customer.setPhone(updatedCustomer.getPhone());
                    customer.setEmail(updatedCustomer.getEmail());
                    customer.setAddress(updatedCustomer.getAddress());

                    return ResponseEntity.ok(customerRepository.save(customer));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {

        if (!customerRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        if (appointmentRepository.existsByCustomer_Id(id)) {
            return ResponseEntity.badRequest()
                    .body("Cannot delete customer because appointments are linked to this customer.");
        }

        customerRepository.deleteById(id);

        return ResponseEntity.ok("Customer deleted successfully.");
    }
}