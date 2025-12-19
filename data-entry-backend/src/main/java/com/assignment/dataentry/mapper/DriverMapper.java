package com.assignment.dataentry.mapper;

import com.assignment.dataentry.dto.DriverRequestDto;
import com.assignment.dataentry.entity.Driver;

public class DriverMapper {

    public static Driver toEntity(DriverRequestDto dto) {
        return Driver.builder()
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .mobile(dto.getMobile())
                .dateOfBirth(dto.getDateOfBirth())
                .licenseNumber(dto.getLicenseNumber())
                .experienceYears(dto.getExperienceYears())
                .address1(dto.getAddress1())
                .address2(dto.getAddress2())
                .city(dto.getCity())
                .state(dto.getState())
                .zipCode(dto.getZipCode())
                .build();
    }
}
