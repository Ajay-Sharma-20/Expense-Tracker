import axios from 'axios';

const API = axios.create({
        baseURL: 'http://localhost:5000/api',
});


API.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if(token){
                config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
});

export const loginUser = (credentials) => API.post('/auth/login', credentials);
export const registerUser = (userData) => API.post('/auth/register', userData);

export const fetchTransactions = () => API.get('/transactions');
export const createTransaction = (data) => API.post('/transactions', data);
export const updateTransaction = (id, data) => API.put(`/transactions/${id}`, data);
export const deleteTransaction = (id) => API.delete(`/transactions/${id}`);

export default API;