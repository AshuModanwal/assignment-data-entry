import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table } from '../components/Table';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import { ActionMenu } from '../components/ActionMenu';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { driverApi } from '../services/driverApi';
import { API_BASE_URL } from '../config/env';
import type { Driver } from '../types';
import './ListPage.css';

export function DriverList() {
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; driver: Driver | null }>({
    isOpen: false,
    driver: null,
  });
  const [deleting, setDeleting] = useState(false);

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const pageData = await driverApi.getDrivers(searchTerm, currentPage, pageSize);
      setDrivers(pageData.content);
      setTotalElements(pageData.totalElements);
      setTotalPages(pageData.totalPages);
    } catch (error) {
      console.error('Error fetching drivers:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch drivers. Please try again.';
      alert(errorMessage);
      // Reset to empty state on error
      setDrivers([]);
      setTotalElements(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, [currentPage, pageSize, searchTerm]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(0);
  };

  const handleDelete = async () => {
    if (!deleteModal.driver) return;

    // Prevent double clicks
    if (deleting) return;

    const driverId = deleteModal.driver.id;
    const driverName = `${deleteModal.driver.firstName} ${deleteModal.driver.lastName}`;

    // DEBUG: Log before DELETE
    console.log('[DRIVER DELETE DEBUG] Driver ID:', driverId);
    console.log('[DRIVER DELETE DEBUG] DELETE URL:', `${API_BASE_URL}/api/drivers/${driverId}`);

    try {
      setDeleting(true);

      // Call DELETE API
      await driverApi.deleteDriver(driverId);

      // DEBUG: Log success
      console.log('[DRIVER DELETE DEBUG] Delete successful for driver ID:', driverId);

      // Close modal
      setDeleteModal({ isOpen: false, driver: null });

      // Remove driver from UI list without full reload
      setDrivers((prev) => prev.filter((d) => d.id !== driverId));
      setTotalElements((prev) => Math.max(0, prev - 1));

      // Show success message
      alert('Driver deleted successfully!');

      // Refresh list to ensure pagination is correct
      await fetchDrivers();
    } catch (error) {
      console.error('[DRIVER DELETE DEBUG] Error deleting driver:', error);
      console.error('[DRIVER DELETE DEBUG] Full error object:', JSON.stringify(error, null, 2));

      // Extract error message from ApiResponse or use default
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to delete driver. Please try again.';

      // Show error message
      alert(errorMessage);

      // Keep modal open on failure so user can retry
      // Don't close the modal
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { header: 'First Name', accessor: 'firstName' as keyof Driver },
    { header: 'Last Name', accessor: 'lastName' as keyof Driver },
    { header: 'Email', accessor: 'email' as keyof Driver },
    { header: 'Mobile', accessor: 'mobile' as keyof Driver },
    { header: 'License #', accessor: 'licenseNumber' as keyof Driver },
    { header: 'Experience (Years)', accessor: 'experienceYears' as keyof Driver },
    { header: 'City', accessor: 'city' as keyof Driver },
    { header: 'State', accessor: 'state' as keyof Driver },
    {
      header: 'Actions',
      accessor: (row: Driver) => (
        <ActionMenu
          onEdit={() => navigate(`/drivers/${row.id}/edit`)}
          onDelete={() => setDeleteModal({ isOpen: true, driver: row })}
        />
      ),
    },
  ];

  return (
    <div className="list-page-container">
      <div className="list-page-header">
        <h1 className="list-page-title">Drivers</h1>
        <button className="btn-primary" onClick={() => navigate('/drivers/new')}>
          Create Driver
        </button>
      </div>

      <div className="list-page-content">
        <div className="search-section">
          <SearchBar
            placeholder="Search by name, email, mobile, or license number..."
            onSearch={handleSearch}
          />
        </div>

        {loading ? (
          <div className="loading-state">Loading...</div>
        ) : (
          <>
            <Table columns={columns} data={drivers} />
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
        title="Delete Driver"
        message={`Are you sure you want to delete ${deleteModal.driver?.firstName} ${deleteModal.driver?.lastName}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ isOpen: false, driver: null })}
        confirmText="Delete"
        variant="danger"
        isLoading={deleting}
      />
    </div>
  );
}

