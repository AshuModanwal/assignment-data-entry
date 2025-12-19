package com.assignment.dataentry.mapper;

import com.assignment.dataentry.dto.CompanyRequestDto;
import com.assignment.dataentry.entity.Company;

public class CompanyMapper {

    public static Company toEntity(CompanyRequestDto dto) {

        return Company.builder()
                .companyName(dto.getCompanyName())
                .establishedOn(dto.getEstablishedOn())
                .registrationNumber(dto.getRegistrationNumber())
                .website(dto.getWebsite())
                .address1(dto.getAddress1())
                .address2(dto.getAddress2())
                .city(dto.getCity())
                .state(dto.getState())
                .zipCode(dto.getZipCode())
                .primaryContactFirstName(dto.getPrimaryContactFirstName())
                .primaryContactLastName(dto.getPrimaryContactLastName())
                .primaryContactEmail(dto.getPrimaryContactEmail())
                .primaryContactMobile(dto.getPrimaryContactMobile())
                .build();
    }
}
