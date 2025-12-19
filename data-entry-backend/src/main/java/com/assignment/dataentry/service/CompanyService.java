package com.assignment.dataentry.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.assignment.dataentry.entity.Company;

public interface CompanyService {

    Company createCompany(Company company);

    Page<Company> getCompanies(String search, Pageable pageable);

    Company getCompanyById(Long id);


    Company updateCompany(Long id, Company updatedCompany);

    void deleteCompany(Long id);
}
