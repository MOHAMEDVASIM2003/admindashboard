import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchAllProducts, toggleFavoriteProduct } from '../api/apiService';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchAllProducts()
      .then((data) => setProducts(data))
      .catch((err) => alert(err));
  }, []);

  const handleToggleFavorite = (item) => {
    const updatedFavorite = !item.favorites;

    toggleFavoriteProduct(item.productName, item.favorites)
      .then((res) => {
        if (res === 'success') {
          setProducts((prev) =>
            prev.map((p) =>
              p.productName === item.productName
                ? { ...p, favorites: updatedFavorite }
                : p
            )
          );
        } else {
          alert('Update failed');
        }
      })
      .catch((err) => {
        // Offline mode: toggle locally without backend
        setProducts((prev) =>
          prev.map((p) =>
            p.productName === item.productName
              ? { ...p, favorites: updatedFavorite }
              : p
          )
        );
      });
  };

  const favorites = products.filter((p) => p.favorites);

  return (
    <ProductContext.Provider value={{ products, favorites, handleToggleFavorite }}>
      {children}
    </ProductContext.Provider>
  );
};
