import { products } from '../data/products';

export const productAPI = {
  getAll: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(products), 100);
    });
  },

  getById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = products.find(p => p.id === id);
        resolve(product);
      }, 100);
    });
  },

  getByCategory: async (category, subcategory = null) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = products.filter(p => p.category === category);
        if (subcategory) {
          filtered = filtered.filter(p => p.subcategory === subcategory);
        }
        resolve(filtered);
      }, 100);
    });
  },

  create: async (productData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newProduct = {
          ...productData,
          id: String(products.length + 1)
        };
        products.push(newProduct);
        resolve(newProduct);
      }, 100);
    });
  },

  update: async (id, productData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
          products[index] = { ...products[index], ...productData };
          resolve(products[index]);
        }
        resolve(null);
      }, 100);
    });
  },

  delete: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
          products.splice(index, 1);
        }
        resolve({ success: true });
      }, 100);
    });
  },
};

// Auth API calls (placeholder - uses localStorage for now)
export const authAPI = {
  login: async (email, password) => {
    return {
      user: { email },
      token: 'mock-token'
    };
  },
  register: async (userData) => {
    return {
      user: { email: userData.email, username: userData.username },
      token: 'mock-token'
    };
  },
};