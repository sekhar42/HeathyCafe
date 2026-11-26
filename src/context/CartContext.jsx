import React, { useEffect, useMemo, useState } from 'react';
import { CAFE_CONFIG } from '../data/cafeData';
import { CartContext } from '../hooks/useCart';
import { loadCart, saveCart } from '../utils/storage';

const buildCartKey = (productId, customizations = []) => {
  const normalized = [...customizations].map((c) => c.label).sort().join('|');
  return `${productId}::${normalized}`;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => loadCart());
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const closeToast = () => {
    setToast((prev) => ({ ...prev, open: false }));
  };

  const addToCart = (product, quantity = 1, selectedCustomizations = []) => {
    const addOnTotal = selectedCustomizations.reduce(
      (sum, option) => sum + (Number(option.price) || 0),
      0
    );
    const unitPrice = product.price + addOnTotal;
    const cartKey = buildCartKey(product.id, selectedCustomizations);

    setItems((prev) => {
      const idx = prev.findIndex((item) => item.cartKey === cartKey);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }

      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          image: product.image,
          isVeg: product.isVeg,
          calories: product.calories,
          protein: product.protein,
          basePrice: product.price,
          unitPrice,
          customizations: selectedCustomizations,
          quantity,
        },
      ];
    });

    showToast(`Added ${quantity} × ${product.name} to your bag`);
  };

  const removeFromCart = (cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const summary = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const tax = Math.round(subtotal * CAFE_CONFIG.taxRate);
    const qualifiesFreeDelivery = subtotal >= CAFE_CONFIG.freeDeliveryThreshold;
    const deliveryFee = subtotal === 0 || qualifiesFreeDelivery ? 0 : CAFE_CONFIG.deliveryFee;

    return {
      totalItems,
      subtotal,
      tax,
      deliveryFee,
      qualifiesFreeDelivery,
      totalWithDelivery: subtotal + tax + deliveryFee,
      totalTakeaway: subtotal + tax,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...summary,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toast,
        showToast,
        closeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
