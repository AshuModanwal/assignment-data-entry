export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  licenseNumber: string;
  experienceYears: number;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface DriverRequest {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  licenseNumber: string;
  experienceYears: number;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Company {
  id: number;
  companyName: string;
  establishedOn: string;
  registrationNumber: string;
  website: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  primaryContactFirstName: string;
  primaryContactLastName: string;
  primaryContactEmail: string;
  primaryContactMobile: string;
}

export interface CompanyRequest {
  companyName: string;
  establishedOn: string;
  registrationNumber: string;
  website: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  primaryContactFirstName: string;
  primaryContactLastName: string;
  primaryContactEmail: string;
  primaryContactMobile: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

