package com.assignment.dataentry.service.impl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import jakarta.persistence.criteria.Predicate;


import com.assignment.dataentry.entity.Driver;
import com.assignment.dataentry.exception.ResourceNotFoundException;
import com.assignment.dataentry.repository.DriverRepository;
import com.assignment.dataentry.service.DriverService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;

    @Override
    public Driver createDriver(Driver driver) {
        log.info("Creating driver: {} {} | email={} | licenseNumber={}", 
                driver.getFirstName(), driver.getLastName(), driver.getEmail(), driver.getLicenseNumber());
        try {
            Driver savedDriver = driverRepository.save(driver);
            log.info("Driver created successfully | id={} | firstName={} | lastName={}", 
                    savedDriver.getId(), savedDriver.getFirstName(), savedDriver.getLastName());
            return savedDriver;
        } catch (Exception e) {
            log.error("Error creating driver | firstName={} | lastName={} | email={}", 
                    driver.getFirstName(), driver.getLastName(), driver.getEmail(), e);
            throw e;
        }
    }

    @Override
    public Driver getDriverById(Long id) {
        log.debug("Fetching driver by id | id={}", id);
        try {
            return driverRepository.findById(id)
                    .orElseThrow(() -> {
                        log.warn("Driver not found with id {}", id);
                        return new ResourceNotFoundException("Driver not found with id " + id);
                    });
        } catch (ResourceNotFoundException e) {
            log.warn("Driver not found | id={}", id);
            throw e;
        } catch (Exception e) {
            log.error("Error fetching driver by id | id={}", id, e);
            throw e;
        }
    }

    @Override
    public Driver updateDriver(Long id, Driver updatedDriver) {
        log.info("Updating driver | id={} | firstName={} | lastName={}",
                id, updatedDriver.getFirstName(), updatedDriver.getLastName());

        try {
            Driver existing = getDriverById(id);
            log.debug("Driver found for update | id={} | existingFirstName={} | existingLastName={}",
                    id, existing.getFirstName(), existing.getLastName());

            existing.setFirstName(updatedDriver.getFirstName());
            existing.setLastName(updatedDriver.getLastName());
            existing.setEmail(updatedDriver.getEmail());
            existing.setMobile(updatedDriver.getMobile());
            existing.setDateOfBirth(updatedDriver.getDateOfBirth());
            existing.setLicenseNumber(updatedDriver.getLicenseNumber());
            existing.setExperienceYears(updatedDriver.getExperienceYears());
            existing.setAddress1(updatedDriver.getAddress1());
            existing.setAddress2(updatedDriver.getAddress2());
            existing.setCity(updatedDriver.getCity());
            existing.setState(updatedDriver.getState());
            existing.setZipCode(updatedDriver.getZipCode());

            Driver savedDriver = driverRepository.save(existing);
            log.info("Driver updated successfully | id={} | firstName={} | lastName={}",
                    savedDriver.getId(), savedDriver.getFirstName(), savedDriver.getLastName());

            return savedDriver;

        } catch (Exception e) {
            log.error("Error updating driver | id={} | firstName={} | lastName={}",
                    id, updatedDriver.getFirstName(), updatedDriver.getLastName(), e);
            throw e;
        }
    }

    @Override
    public Page<Driver> getDrivers(String search, Pageable pageable) {

        log.info("Fetching drivers | search={} | page={} | size={}",
                search, pageable.getPageNumber(), pageable.getPageSize());

        try {
            Specification<Driver> spec = buildDriverSearchSpec(search);

            Page<Driver> drivers = driverRepository.findAll(spec, pageable);

            log.info("Drivers fetched successfully | totalElements={} | totalPages={} | currentPage={}",
                    drivers.getTotalElements(), drivers.getTotalPages(), drivers.getNumber());

            return drivers;
        } catch (Exception e) {
            log.error("Error fetching drivers | search={} | page={} | size={}",
                    search, pageable.getPageNumber(), pageable.getPageSize(), e);
            throw e;
        }
    }

    private Specification<Driver> buildDriverSearchSpec(String search) {

        return (root, query, cb) -> {

            if (search == null || search.isBlank()) {
                return cb.conjunction();
            }

            String like = "%" + search.toLowerCase() + "%";
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(cb.like(cb.lower(root.get("firstName")), like));
            predicates.add(cb.like(cb.lower(root.get("lastName")), like));
            predicates.add(cb.like(cb.lower(root.get("state")), like));
            predicates.add(cb.like(root.get("mobile"), like));
            predicates.add(cb.like(cb.lower(root.get("licenseNumber")), like));

            // ✅ CORRECT
            return cb.or(predicates.toArray(new Predicate[0]));
        };
    }


    // Delete
    @Override
    public void deleteDriver(Long id) {
        log.info("Deleting driver | id={}", id);

        try {
            Driver existing = getDriverById(id);
            log.debug("Driver found for deletion | id={} | firstName={} | lastName={}", 
                    id, existing.getFirstName(), existing.getLastName());

            driverRepository.delete(existing);
            log.info("Driver deleted successfully | id={} | firstName={} | lastName={}", 
                    id, existing.getFirstName(), existing.getLastName());
        } catch (Exception e) {
            log.error("Error deleting driver | id={}", id, e);
            throw e;
        }
    }
}
