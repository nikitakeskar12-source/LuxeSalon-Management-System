
package com.luxesalon.backend.controller;

import com.luxesalon.backend.entity.Staff;
import com.luxesalon.backend.repository.StaffRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "http://localhost:5173")
public class StaffController {

    private final StaffRepository staffRepository;

    public StaffController(StaffRepository staffRepository) {
        this.staffRepository = staffRepository;
    }

    // Get all staff members
    @GetMapping
    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    // Add a staff member
    @PostMapping
    public Staff addStaff(@RequestBody Staff staff) {
        return staffRepository.save(staff);
    }

    // Get staff member by ID
    @GetMapping("/{id}")
    public ResponseEntity<Staff> getStaffById(@PathVariable Long id) {
        return staffRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update staff member
    @PutMapping("/{id}")
    public ResponseEntity<Staff> updateStaff(
            @PathVariable Long id,
            @RequestBody Staff updatedStaff) {

        return staffRepository.findById(id)
                .map(staff -> {
                    staff.setName(updatedStaff.getName());
                    staff.setRole(updatedStaff.getRole());
                    staff.setPhone(updatedStaff.getPhone());
                    staff.setEmail(updatedStaff.getEmail());
                    staff.setExperience(updatedStaff.getExperience());
                    staff.setStatus(updatedStaff.getStatus());

                    return ResponseEntity.ok(staffRepository.save(staff));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete staff member
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStaff(@PathVariable Long id) {
        if (!staffRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        staffRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
