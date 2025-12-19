import axios, { AxiosError } from 'axios';
import { API_BASE_URL, API_USERNAME, API_PASSWORD } from '../config/env';
import type { ApiResponse, PageResponse, Driver, DriverRequest, Company, CompanyRequest } from '../types';

// Create Basic Auth token
const createBasicAuthToken = (username: string, password: string): string => {
  const credentials = `${username}:${password}`;
  return `Basic ${btoa(credentials)}`;
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': createBasicAuthToken(API_USERNAME, API_PASSWORD),
  },
});

// Helper to handle ApiResponse wrapper
const handleApiResponse = <T>(response: ApiResponse<T>): T => {
  if (!response.success) {
    throw new Error(response.message || 'API request failed');
  }
  return response.data;
};

// Error interceptor to handle ApiResponse errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    // Network error (no response from server)
    if (!error.response) {
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error('Unable to connect to the server. Please ensure the backend is running on http://localhost:8080');
      }
      throw new Error(error.message || 'Network error occurred');
    }

    // If backend returns ApiResponse structure in error, extract the message
    if (error.response.data && typeof error.response.data === 'object' && 'success' in error.response.data) {
      const apiError = error.response.data as ApiResponse<unknown>;
      if (!apiError.success && apiError.message) {
        throw new Error(apiError.message);
      }
    }

    // HTTP error without ApiResponse structure
    const status = error.response.status;
    const statusText = error.response.statusText;
    throw new Error(`Request failed: ${status} ${statusText}`);
  }
);

// Driver APIs
export const driverApi = {
  getAll: async (search?: string, page: number = 0, size: number = 10): Promise<PageResponse<Driver>> => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    params.append('page', page.toString());
    params.append('size', size.toString());

    const response = await apiClient.get<ApiResponse<PageResponse<Driver>>>(`/api/drivers?${params.toString()}`);
    return handleApiResponse(response.data);
  },

  getById: async (id: number): Promise<Driver> => {
    const response = await apiClient.get<ApiResponse<Driver>>(`/api/drivers/${id}`);
    return handleApiResponse(response.data);
  },

  create: async (data: DriverRequest): Promise<Driver> => {
    const response = await apiClient.post<ApiResponse<Driver>>('/api/drivers', data);
    return handleApiResponse(response.data);
  },

  update: async (id: number, data: DriverRequest): Promise<Driver> => {
    const response = await apiClient.put<ApiResponse<Driver>>(`/api/drivers/${id}`, data);
    return handleApiResponse(response.data);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/drivers/${id}`);
  },
};

// Company APIs
export const companyApi = {
  getAll: async (search?: string, page: number = 0, size: number = 10): Promise<PageResponse<Company>> => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    params.append('page', page.toString());
    params.append('size', size.toString());

    const response = await apiClient.get<ApiResponse<PageResponse<Company>>>(`/api/companies?${params.toString()}`);
    return handleApiResponse(response.data);
  },

  getById: async (id: number): Promise<Company> => {
    const response = await apiClient.get<ApiResponse<Company>>(`/api/companies/${id}`);
    return handleApiResponse(response.data);
  },

  create: async (data: CompanyRequest): Promise<Company> => {
    const response = await apiClient.post<ApiResponse<Company>>('/api/companies', data);
    return handleApiResponse(response.data);
  },

  update: async (id: number, data: CompanyRequest): Promise<Company> => {
    const response = await apiClient.put<ApiResponse<Company>>(`/api/companies/${id}`, data);
    return handleApiResponse(response.data);
  },

  delete: async (id: number): Promise<void> => {
    // DELETE endpoint returns ApiResponse<Void> or ApiResponse<null>
    const response = await apiClient.delete<ApiResponse<null>>(`/api/companies/${id}`);
    
    // DEBUG: Log full response for troubleshooting
    console.log('[DELETE DEBUG] Full API response:', response);
    console.log('[DELETE DEBUG] Response status:', response.status);
    console.log('[DELETE DEBUG] Response data:', response.data);
    
    // Handle ApiResponse wrapper - backend returns ApiResponse with success/message/data
    if (response.data) {
      // Validate ApiResponse structure
      if (typeof response.data === 'object' && 'success' in response.data) {
        const apiResponse = response.data as ApiResponse<null>;
        console.log('[DELETE DEBUG] ApiResponse success:', apiResponse.success);
        console.log('[DELETE DEBUG] ApiResponse message:', apiResponse.message);
        
        if (!apiResponse.success) {
          throw new Error(apiResponse.message || 'Delete operation failed');
        }
        // Success - no need to return anything
        return;
      }
    }
    
    // If no response data but status is 2xx, assume success
    if (response.status >= 200 && response.status < 300) {
      console.log('[DELETE DEBUG] Success based on HTTP status:', response.status);
      return;
    }
    
    // Unexpected response format
    throw new Error('Unexpected response format from delete endpoint');
  },
};

