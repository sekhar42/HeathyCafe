const STORAGE_KEYS = {
  CART: 'healthy_cafe_cart_v1',
  ORDERS: 'healthy_cafe_demo_orders_v1',
  RESERVATIONS: 'healthy_cafe_demo_reservations_v1',
};

export const loadFromStorage = (key, fallback = []) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

export const saveToStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
};

export const loadCart = () => loadFromStorage(STORAGE_KEYS.CART, []);
export const saveCart = (items) => saveToStorage(STORAGE_KEYS.CART, items);

export const loadDemoOrders = () => loadFromStorage(STORAGE_KEYS.ORDERS, []);
export const saveDemoOrder = (order) => {
  const existing = loadDemoOrders();
  saveToStorage(STORAGE_KEYS.ORDERS, [order, ...existing]);
};

export const loadDemoReservations = () => loadFromStorage(STORAGE_KEYS.RESERVATIONS, []);
export const saveDemoReservation = (reservation) => {
  const existing = loadDemoReservations();
  saveToStorage(STORAGE_KEYS.RESERVATIONS, [reservation, ...existing]);
};
