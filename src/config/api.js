// API Configuration
// Default to relative path so CRA dev server proxy can forward requests in development.
const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

// Helper function to make API requests
export const apiCall = async (endpoint, options = {}) => {
  const {
    method = 'GET',
    body = null,
    headers = {},
    includeAuth = true,
  } = options;

  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  // Add auth token if available
  if (includeAuth) {
    const token = localStorage.getItem('token');
    if (token) {
      defaultHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const config = {
    method,
    headers: defaultHeaders,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth APIs
export const authAPI = {
  register: (userData) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: userData,
      includeAuth: false,
    }),

  login: (credentials) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: credentials,
      includeAuth: false,
    }),

  getCurrentUser: () =>
    apiCall('/auth/me', {
      method: 'GET',
    }),
};

// Product APIs
export const productAPI = {
  getAllProducts: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/products${queryString ? `?${queryString}` : ''}`, {
      method: 'GET',
      includeAuth: false,
    });
  },

  getProductById: (id) =>
    apiCall(`/products/${id}`, {
      method: 'GET',
      includeAuth: false,
    }),

  createProduct: (productData) =>
    apiCall('/products', {
      method: 'POST',
      body: productData,
    }),

  updateProduct: (id, productData) =>
    apiCall(`/products/${id}`, {
      method: 'PUT',
      body: productData,
    }),

  deleteProduct: (id) =>
    apiCall(`/products/${id}`, {
      method: 'DELETE',
    }),

  addReview: (productId, reviewData) =>
    apiCall(`/products/${productId}/review`, {
      method: 'POST',
      body: reviewData,
    }),
  deleteReview: (productId, reviewId) =>
    apiCall(`/products/${productId}/review/${reviewId}`, {
      method: 'DELETE',
    }),
};

// Cart APIs
export const cartAPI = {
  getCart: () =>
    apiCall('/cart', {
      method: 'GET',
    }),

  addToCart: (cartData) =>
    apiCall('/cart/add', {
      method: 'POST',
      body: cartData,
    }),

  updateCart: (cartData) =>
    apiCall('/cart/update', {
      method: 'PUT',
      body: cartData,
    }),

  removeFromCart: (productId) =>
    apiCall('/cart/remove', {
      method: 'DELETE',
      body: { productId },
    }),

  clearCart: () =>
    apiCall('/cart/clear', {
      method: 'DELETE',
    }),
};

// Order APIs
export const orderAPI = {
  createOrder: (orderData) =>
    apiCall('/orders', {
      method: 'POST',
      body: orderData,
    }),

  getUserOrders: () =>
    apiCall('/orders', {
      method: 'GET',
    }),

  getOrderById: (id) =>
    apiCall(`/orders/${id}`, {
      method: 'GET',
    }),

  updateOrderStatus: (id, status) =>
    apiCall(`/orders/${id}/status`, {
      method: 'PUT',
      body: { status },
    }),

  getAllOrders: () =>
    apiCall('/orders/admin/all', {
      method: 'GET',
    }),
};

// Wishlist APIs
export const wishlistAPI = {
  getWishlist: () =>
    apiCall('/wishlist', {
      method: 'GET',
    }),

  addToWishlist: (productId) =>
    apiCall('/wishlist/add', {
      method: 'POST',
      body: { productId },
    }),

  removeFromWishlist: (productId) =>
    apiCall('/wishlist/remove', {
      method: 'DELETE',
      body: { productId },
    }),
};
// Consultation APIs
export const consultationAPI = {
  bookConsultation: (consultationData) =>
    apiCall('/consultations/book', {
      method: 'POST',
      body: consultationData,
    }),

  getAllConsultations: () =>
    apiCall('/consultations/admin/all', {
      method: 'GET',
    }),

  updateConsultationStatus: (consultationId, status, adminNotes) =>
    apiCall('/consultations/admin/update-status', {
      method: 'PUT',
      body: { consultationId, status, adminNotes },
    }),

  deleteConsultation: (consultationId) =>
    apiCall('/consultations/admin/delete', {
      method: 'DELETE',
      body: { consultationId },
    }),
};