package com.assignment.dataentry.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.assignment.dataentry.entity.Driver;

public interface DriverService {

    Driver createDriver(Driver driver);

    Page<Driver> getDrivers(String search, Pageable pageable);

    Driver getDriverById(Long id);


    Driver updateDriver(Long id, Driver driver);

    void deleteDriver(Long id);
}
