import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FormInput } from '../components/FormInput';
import { driverApi } from '../services/driverApi';
import type { DriverRequest } from '../types';
import './FormPage.css';

export function DriverForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<DriverRequest>({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    dateOfBirth: '',
    licenseNumber: '',
    experienceYears: 0,
    address1: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DriverRequest, string>>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      loadDriver();
    }
  }, [id, isEdit]);

  const loadDriver = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const driver = await driverApi.getDriverById(Number(id));
      setFormData({
        firstName: driver.firstName,
        lastName: driver.lastName,
        email: driver.email,
        mobile: driver.mobile,
        dateOfBirth: driver.dateOfBirth,
        licenseNumber: driver.licenseNumber,
        experienceYears: driver.experienceYears,
        address1: driver.address1,
        address2: driver.address2 || '',
        city: driver.city,
        state: driver.state,
        zipCode: driver.zipCode,
      });
    } catch (error) {
      console.error('Error loading driver:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to load driver. Please try again.';
      alert(errorMessage);
      navigate('/drivers');
    } finally {
      setLoading(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof DriverRequest, string>> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile must be 10 digits';
    }
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'License number is required';
    if (formData.experienceYears < 0) {
      newErrors.experienceYears = 'Experience must be positive';
    }
    if (!formData.address1.trim()) newErrors.address1 = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'Zip code is required';
    } else if (!/^[0-9]{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Invalid zip code';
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
        // PUT /api/drivers/{id} - Update existing driver
        await driverApi.updateDriver(Number(id), formData);
        alert('Driver updated successfully!');
      } else {
        // POST /api/drivers - Create new driver
        await driverApi.createDriver(formData);
        alert('Driver created successfully!');
      }
      // Redirect to drivers list after successful creation/update
      navigate('/drivers');
    } catch (error) {
      console.error('Error saving driver:', error);
      // Extract error message from ApiResponse or use default
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to save driver. Please try again.';
      alert(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'experienceYears' ? Number(value) || 0 : value,
    }));
    if (errors[name as keyof DriverRequest]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (loading && isEdit) {
    return <div className="form-page-container">Loading...</div>;
  }

  return (
    <div className="form-page-container">
      <div className="form-page-header">
        <h1 className="form-page-title">{isEdit ? 'Edit Driver' : 'Create Driver'}</h1>
        <button className="btn-secondary" onClick={() => navigate('/drivers')}>
          Back to List
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-section">
          <h2 className="form-section-title">Personal Information</h2>
          <div className="form-row">
            <FormInput
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
              required
            />
            <FormInput
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
              required
            />
          </div>
          <div className="form-row">
            <FormInput
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />
            <FormInput
              label="Mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              error={errors.mobile}
              required
              placeholder="10 digits"
            />
          </div>
          <FormInput
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            error={errors.dateOfBirth}
            required
          />
        </div>

        <div className="form-section">
          <h2 className="form-section-title">License & Experience</h2>
          <div className="form-row">
            <FormInput
              label="License Number"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleChange}
              error={errors.licenseNumber}
              required
            />
            <FormInput
              label="Experience (Years)"
              name="experienceYears"
              type="number"
              value={formData.experienceYears.toString()}
              onChange={handleChange}
              error={errors.experienceYears}
              required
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

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/drivers')}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={loading || saving}>
            {saving ? 'Saving...' : isEdit ? 'Update Driver' : 'Create Driver'}
          </button>
        </div>
      </form>
    </div>
  );
}

