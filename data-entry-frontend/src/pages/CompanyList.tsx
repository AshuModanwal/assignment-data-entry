import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table } from '../components/Table';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import { ActionMenu } from '../components/ActionMenu';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { companyApi } from '../services/api';
import { API_BASE_URL } from '../config/env';
import type { Company } from '../types';
import './ListPage.css';

export function CompanyList() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; company: Company | null }>({
    isOpen: false,
    company: null,
  });
  const [deleting, setDeleting] = useState(false);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const pageData = await companyApi.getAll(searchTerm, currentPage, pageSize);
      setCompanies(pageData.content);
      setTotalElements(pageData.totalElements);
      setTotalPages(pageData.totalPages);
    } catch (error) {
      console.error('Error fetching companies:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch companies. Please try again.';
      alert(errorMessage);
      // Reset to empty state on error
      setCompanies([]);
      setTotalElements(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [currentPage, pageSize, searchTerm]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(0);
  };

  const handleDelete = async () => {
    if (!deleteModal.company) return;
    
    // Prevent double clicks
    if (deleting) return;

    const companyId = deleteModal.company.id;
    const companyName = deleteModal.company.companyName;

    // DEBUG: Log before DELETE
    console.log('[DELETE DEBUG] Company ID:', companyId);
    console.log('[DELETE DEBUG] DELETE URL:', `${API_BASE_URL}/api/companies/${companyId}`);

    try {
      setDeleting(true);
      
      // Call DELETE API
      await companyApi.delete(companyId);
      
      // DEBUG: Log success
      console.log('[DELETE DEBUG] Delete successful for company ID:', companyId);
      
      // Close modal
      setDeleteModal({ isOpen: false, company: null });
      
      // Remove company from UI list without full reload
      setCompanies((prev) => prev.filter((c) => c.id !== companyId));
      setTotalElements((prev) => Math.max(0, prev - 1));
      
      // Show success message
      alert('Company deleted successfully!');
      
      // Refresh list to ensure pagination is correct
      await fetchCompanies();
    } catch (error) {
      console.error('[DELETE DEBUG] Error deleting company:', error);
      console.error('[DELETE DEBUG] Full error object:', JSON.stringify(error, null, 2));
      
      // Extract error message from ApiResponse or use default
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to delete company. Please try again.';
      
      // Show error message
      alert(errorMessage);
      
      // Keep modal open on failure so user can retry
      // Don't close the modal
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { header: 'Company Name', accessor: 'companyName' as keyof Company },
    { header: 'Registration Number', accessor: 'registrationNumber' as keyof Company },
    { header: 'Website', accessor: 'website' as keyof Company },
    { header: 'City', accessor: 'city' as keyof Company },
    { header: 'State', accessor: 'state' as keyof Company },
    { header: 'Primary Contact Name', accessor: (row: Company) => `${row.primaryContactFirstName} ${row.primaryContactLastName}` },
    { header: 'Primary Contact Email', accessor: 'primaryContactEmail' as keyof Company },
    {
      header: 'Actions',
      accessor: (row: Company) => (
        <ActionMenu
          onEdit={() => navigate(`/companies/${row.id}/edit`)}
          onDelete={() => setDeleteModal({ isOpen: true, company: row })}
        />
      ),
    },
  ];

  return (
    <div className="list-page-container">
      <div className="list-page-header">
        <h1 className="list-page-title">Companies</h1>
        <button className="btn-primary" onClick={() => navigate('/companies/new')}>
          Create Company
        </button>
      </div>

      <div className="list-page-content">
        <div className="search-section">
          <SearchBar
            placeholder="Search by company name, registration number, city, or contact email..."
            onSearch={handleSearch}
          />
        </div>

        {loading ? (
          <div className="loading-state">Loading...</div>
        ) : (
          <>
            <Table columns={columns} data={companies} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalElements={totalElements}
              onPageChange={setCurrentPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(0);
              }}
            />
          </>
        )}
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        title="Delete Company"
        message={`Are you sure you want to delete ${deleteModal.company?.companyName}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, company: null })}
        confirmText="Delete"
        variant="danger"
        isLoading={deleting}
      />
    </div>
  );
}

