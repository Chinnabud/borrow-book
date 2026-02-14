import axios from 'axios';
import { Platform } from 'react-native';

// Use 10.0.2.2 for Android emulator to access localhost, otherwise localhost
const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000/api' : 'http://localhost:3000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const authService = {
    login: (data: any) => api.post('/auth/login', data),
    register: (data: any) => api.post('/auth/register', data),
};

export const bookService = {
    getAll: () => api.get('/books'),
    getById: (id: number) => api.get(`/books/${id}`),
    create: (data: any) => api.post('/books', data),
    update: (id: number, data: any) => api.put(`/books/${id}`, data),
    delete: (id: number) => api.delete(`/books/${id}`),
};

export const borrowService = {
    borrow: (data: any) => api.post('/borrow/borrow', data),
    returnBook: (data: any) => api.post('/borrow/return', data),
    getHistory: (memberId?: number) => {
        const url = memberId ? `/borrow/history?member_id=${memberId}` : '/borrow/history';
        return api.get(url);
    },
};

export const memberService = {
    getAll: () => api.get('/members'),
    getById: (id: number) => api.get(`/members/${id}`),
    update: (id: number, data: any) => api.put(`/members/${id}`, data),
    delete: (id: number) => api.delete(`/members/${id}`),
};

export default api;
