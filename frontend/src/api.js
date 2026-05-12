import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000/api/v1' });

export const getOrders = () => api.get('/orders').then(r => r.data);
export const getProducts = () => api.get('/products').then(r => r.data);
export const getCart = (sessionId) => api.get(`/cart/${sessionId}`).then(r => r.data);
export const addItem = (sessionId, item) => api.post(`/cart/${sessionId}/items`, item).then(r => r.data);
export const updateItem = (sessionId, itemId, quantity) => api.put(`/cart/${sessionId}/items/${itemId}`, { quantity }).then(r => r.data);
export const removeItem = (sessionId, itemId) => api.delete(`/cart/${sessionId}/items/${itemId}`).then(r => r.data);
export const applyCoupon = (sessionId, code) => api.post(`/cart/${sessionId}/coupon`, { code }).then(r => r.data);
export const placeOrder = (sessionId, userId) => api.post('/orders', { sessionId, userId }).then(r => r.data);
