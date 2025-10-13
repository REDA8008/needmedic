import { useState, useEffect } from 'react';
import { productAPI } from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 

   
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productAPI.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
};

export const useProduct = (id) => {
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const abortController = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productAPI.getById(id, { signal: abortController.signal });
        setProduct(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

    return () => abortController.abort();
  
  }, [id]);

  return { product, loading, error };
};

export const useProductsByCategory = (category, subcategory = null) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!category) return;

    const abortController = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productAPI.getByCategory(
          category,
          subcategory,
          { signal: abortController.signal }
        );
        setProducts(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      abortController.abort();
    };
  
  }, [category, subcategory]);

  return { products, loading, error };
};