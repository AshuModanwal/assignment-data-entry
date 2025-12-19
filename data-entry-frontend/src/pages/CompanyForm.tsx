import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FormInput } from '../components/FormInput';
import { companyApi } from '../services/api';
import type { CompanyRequest } from '../types';
import './FormPage.css';

export function CompanyForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<CompanyRequest>({
    companyName: '',
    establishedOn: '',
    registrationNumber: '',
    website: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    primaryContactFirstName: '',
    primaryContactLastName: '',
    primaryContactEmail: '',
    primaryContactMobile: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CompanyRequest, string>>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      loadCompany();
    }
  }, [id, isEdit]);

  const loadCompany = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const company = await companyApi.getById(Number(id));
      setFormData({
        companyName: company.companyName,
        establishedOn: company.establishedOn,
        registrationNumber: company.registrationNumber,
        website: company.website,
        address1: company.address1,
        address2: company.address2 || '',
        city: company.city,
        state: company.state,
        zipCode: company.zipCode,
        primaryContactFirstName: company.primaryContactFirstName,
        primaryContactLastName: company.primaryContactLastName,
        primaryContactEmail: company.primaryContactEmail,
        primaryContactMobile: company.primaryContactMobile,
      });
    } catch (error) {
      console.error('Error loading company:', error);
      alert('Failed to load company. Please try again.');
      navigate('/companies');
    } finally {
      setLoading(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CompanyRequest, string>> = {};

    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.establishedOn) newErrors.establishedOn = 'Established date is required';
    if (!formData.registrationNumber.trim()) newErrors.registrationNumber = 'Registration number is required';
    if (formData.website && !/^(https?:\/\/)?[\w.-]+\.[a-zA-Z]{2,}.*$/.test(formData.website)) {
      newErrors.website = 'Invalid website URL';
    }
    if (!formData.address1.trim()) newErrors.address1 = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'Zip code is required';
    } else if (!/^[0-9]{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Invalid zip code';
    }
    if (!formData.primaryContactFirstName.trim()) {
      newErrors.primaryContactFirstName = 'Primary contact first name is required';
    }
    if (!formData.primaryContactLastName.trim()) {
      newErrors.primaryContactLastName = 'Primary contact last name is required';
    }
    if (!formData.primaryContactEmail.trim()) {
      newErrors.primaryContactEmail = 'Primary contact email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.primaryContactEmail)) {
      newErrors.primaryContactEmail = 'Invalid email format';
    }
    if (!formData.primaryContactMobile.trim()) {
      newErrors.primaryContactMobile = 'Primary contact mobile is required';
    } else if (!/^[0-9]{10}$/.test(formData.primaryContactMobile)) {
      newErrors.primaryContactMobile = 'Mobile must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Prevent double submission
    if (saving || loading) return;

    try {
      setSaving(true);
      if (isEdit && id) {
        // PUT /api/companies/{id} - Update existing company
        await companyApi.update(Number(id), formData);
        alert('Company updated successfully!');
      } else {
        // POST /api/companies - Create new company
        await companyApi.create(formData);
        alert('Company created successfully!');
      }
      // Redirect to companies list after successful creation/update
      navigate('/companies');
    } catch (error) {
      console.error('Error saving company:', error);
      // Extract error message from ApiResponse or use default
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to save company. Please try again.';
      alert(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CompanyRequest]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (loading && isEdit) {
    return <div className="form-page-container">Loading...</div>;
  }

  return (
    <div className="form-page-container">
      <div className="form-page-header">
        <h1 className="form-page-title">{isEdit ? 'Edit Company' : 'Create Company'}</h1>
        <button className="btn-secondary" onClick={() => navigate('/companies')}>
          Back to List
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-section">
          <h2 className="form-section-title">Company Information</h2>
          <div className="form-row">
            <FormInput
              label="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              error={errors.companyName}
              required
            />
            <FormInput
              label="Established On"
              name="establishedOn"
              type="date"
              value={formData.establishedOn}
              onChange={handleChange}
              error={errors.establishedOn}
              required
            />
          </div>
          <div className="form-row">
            <FormInput
              label="Registration Number"
              name="registrationNumber"
              value={formData.registrationNumber}
              onChange={handleChange}
              error={errors.registrationNumber}
              required
            />
            <FormInput
              label="Website"
              name="website"
              type="url"
              value={formData.website}
              onChange={handleChange}
              error={errors.website}
              placeholder="https://example.com"
            />
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section-title">Address</h2>
          <FormInput
            label="Address Line 1"
            name="address1"
            value={formData.address1}
            onChange={handleChange}
            error={errors.address1}
            required
          />
          <FormInput
            label="Address Line 2"
            name="address2"
            value={formData.address2}
            onChange={handleChange}
          />
          <div className="form-row">
            <FormInput
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              error={errors.city}
              required
            />
            <FormInput
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              error={errors.state}
              required
            />
            <FormInput
              label="Zip Code"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              error={errors.zipCode}
              required
              placeholder="5-6 digits"
            />
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section-title">Primary Contact</h2>
          <div className="form-row">
            <FormInput
              label="First Name"
              name="primaryContactFirstName"
              value={formData.primaryContactFirstName}
              onChange={handleChange}
              error={errors.primaryContactFirstName}
              required
            />
            <FormInput
              label="Last Name"
              name="primaryContactLastName"
              value={formData.primaryContactLastName}
              onChange={handleChange}
              error={errors.primaryContactLastName}
              required
            />
          </div>
          <div className="form-row">
            <FormInput
              label="Email"
              name="primaryContactEmail"
              type="email"
              value={formData.primaryContactEmail}
              onChange={handleChange}
              error={errors.primaryContactEmail}
              required
            />
            <FormInput
              label="Mobile"
              name="primaryContactMobile"
              value={formData.primaryContactMobile}
              onChange={handleChange}
              error={errors.primaryContactMobile}
              required
              placeholder="10 digits"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/companies')}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={loading || saving}>
            {saving ? 'Saving...' : isEdit ? 'Update Company' : 'Create Company'}
          </button>
        </div>
      </form>
    </div>
  );
}

