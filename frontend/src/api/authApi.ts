import type { Tenant } from '../types/Tenant';
import type { LoginRequest, LoginResponse, RegisterRequest, User } from '../types/Auth';

const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, '')}/v1`;

const getAuthHeaders = (token: string | null): HeadersInit => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export const authApi = {
    async login(credentials: LoginRequest): Promise<LoginResponse> {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Login failed' }));
            throw new Error(error.message || 'Invalid email or password');
        }

        return response.json();
    },

    async register(userData: RegisterRequest): Promise<User> {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Registration failed' }));
            throw new Error(error.message || 'Registration failed');
        }

        return response.json();
    },

    async getCurrentUser(token: string): Promise<User> {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            method: 'GET',
            headers: getAuthHeaders(token),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            throw new Error('Failed to fetch user');
        }

        return response.json();
    },
};

export const tenantApi = {
    async getAll(token: string): Promise<Tenant[]> {
        const response = await fetch(`${API_BASE_URL}/tenants`, {
            method: 'GET',
            headers: getAuthHeaders(token),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            throw new Error('Failed to fetch tenants');
        }

        return response.json();
    },

    async getById(token: string, id: number): Promise<Tenant> {
        const response = await fetch(`${API_BASE_URL}/tenants/${id}`, {
            method: 'GET',
            headers: getAuthHeaders(token),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            throw new Error('Failed to fetch tenant');
        }

        return response.json();
    },

    async create(token: string, tenant: Omit<Tenant, 'id'>): Promise<Tenant> {
        const response = await fetch(`${API_BASE_URL}/tenants`, {
            method: 'POST',
            headers: getAuthHeaders(token),
            body: JSON.stringify(tenant),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            const error = await response.json().catch(() => ({ message: 'Failed to create tenant' }));
            throw new Error(error.message || 'Failed to create tenant');
        }

        return response.json();
    },

    async update(token: string, id: number, tenant: Omit<Tenant, 'id'>): Promise<Tenant> {
        const response = await fetch(`${API_BASE_URL}/tenants/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(token),
            body: JSON.stringify(tenant),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            const error = await response.json().catch(() => ({ message: 'Failed to update tenant' }));
            throw new Error(error.message || 'Failed to update tenant');
        }

        return response.json();
    },

    async delete(token: string, id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/tenants/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(token),
        });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Unauthorized');
            }
            throw new Error('Failed to delete tenant');
        }
    },
};
