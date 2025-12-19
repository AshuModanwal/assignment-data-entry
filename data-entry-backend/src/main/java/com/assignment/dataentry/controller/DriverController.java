package com.assignment.dataentry.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.assignment.dataentry.dto.ApiResponse;
import com.assignment.dataentry.dto.DriverRequestDto;
import com.assignment.dataentry.entity.Driver;
import com.assignment.dataentry.mapper.DriverMapper;
import com.assignment.dataentry.service.DriverService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequestMapping("/api/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    // Create driver
    @PostMapping
    public ResponseEntity<ApiResponse<Driver>> createDriver(
            @Valid @RequestBody DriverRequestDto requestDto) {

        log.info("POST /api/drivers - Creating new driver | firstName={} | lastName={} | email={}",
                requestDto.getFirstName(), requestDto.getLastName(), requestDto.getEmail());

        try {
            Driver driver = DriverMapper.toEntity(requestDto);
            Driver saved = driverService.createDriver(driver);

            log.info("Driver created successfully | id={} | firstName={} | lastName={}", 
                    saved.getId(), saved.getFirstName(), saved.getLastName());

            return ResponseEntity.ok(
                    ApiResponse.success("Driver created successfully", saved)
            );
        } catch (Exception e) {
            log.error("Error creating driver | firstName={} | lastName={}", 
                    requestDto.getFirstName(), requestDto.getLastName(), e);
            throw e;
        }
    }


    // List + Search + Pagination
    @GetMapping
    public ResponseEntity<ApiResponse<Page<Driver>>> getDrivers(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {

        log.info("GET /api/drivers - Fetching drivers | search={} | page={} | size={}", search, page, size);

        try {
            Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
            Page<Driver> drivers = driverService.getDrivers(search, pageable);

            log.info("Drivers fetched successfully | totalElements={} | totalPages={} | currentPage={}",
                    drivers.getTotalElements(), drivers.getTotalPages(), drivers.getNumber());

            return ResponseEntity.ok(
                    ApiResponse.success("Drivers fetched successfully", drivers)
            );
        } catch (Exception e) {
            log.error("Error fetching drivers | search={} | page={} | size={}", search, page, size, e);
            throw e;
        }
    }

    // Get driver by id
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Driver>> getDriverById(
            @PathVariable Long id) {

        log.info("GET /api/drivers/{} - Fetching driver by id", id);

        try {
            Driver driver = driverService.getDriverById(id);

            log.info("Driver fetched successfully | id={} | firstName={} | lastName={}", 
                    driver.getId(), driver.getFirstName(), driver.getLastName());

            return ResponseEntity.ok(
                    ApiResponse.success("Driver fetched successfully", driver)
            );
        } catch (Exception e) {
            log.error("Error fetching driver by id | id={}", id, e);
            throw e;
        }
    }


    // Update driver
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Driver>> updateDriver(
            @PathVariable Long id,
            @RequestBody Driver driver) {

        log.info("PUT /api/drivers/{} - Updating driver | firstName={} | lastName={}", 
                id, driver.getFirstName(), driver.getLastName());

        try {
            Driver updatedDriver = driverService.updateDriver(id, driver);

            log.info("Driver updated successfully | id={} | firstName={} | lastName={}", 
                    updatedDriver.getId(), updatedDriver.getFirstName(), updatedDriver.getLastName());

            return ResponseEntity.ok(
                    ApiResponse.success("Driver updated successfully", updatedDriver)
            );
        } catch (Exception e) {
            log.error("Error updating driver | id={} | firstName={} | lastName={}", 
                    id, driver.getFirstName(), driver.getLastName(), e);
            throw e;
        }
    }

    // Delete driver
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDriver(@PathVariable Long id) {

        log.info("DELETE /api/drivers/{} - Request received", id);

        try {
            driverService.deleteDriver(id);

            log.info("Driver deleted successfully | id={}", id);

            return ResponseEntity.ok(
                    ApiResponse.success("Driver deleted successfully", null)
            );
        } catch (Exception e) {
            log.error("Error deleting driver | id={}", id, e);
            throw e;
        }
    }
}
