import { createContext, useReducer, useEffect } from 'react';

export const CartContext = createContext();

// Action Types
const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';
const LOAD_CART = 'LOAD_CART';

// Initial State
const initialState = {
  items: [], // { id, warehouseId, productId, productName, price, quantity, warehouse }
  totalItems: 0,
  totalAmount: 0,
};

// Reducer Function
function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existingItem = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.warehouseId === action.payload.warehouseId
      );

      let newItems;
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.productId === action.payload.productId &&
          item.warehouseId === action.payload.warehouseId
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }

      return {
        ...state,
        items: newItems,
        totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
        totalAmount: newItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      };
    }

    case REMOVE_ITEM: {
      const newItems = state.items.filter(
        (item) =>
          !(
            item.productId === action.payload.productId &&
            item.warehouseId === action.payload.warehouseId
          )
      );

      return {
        ...state,
        items: newItems,
        totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
        totalAmount: newItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      };
    }

    case UPDATE_QUANTITY: {
      const updatedItems = state.items.map((item) =>
        item.productId === action.payload.productId &&
        item.warehouseId === action.payload.warehouseId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      const filteredItems = updatedItems.filter((item) => item.quantity > 0);

      return {
        ...state,
        items: filteredItems,
        totalItems: filteredItems.reduce((sum, item) => sum + item.quantity, 0),
        totalAmount: filteredItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      };
    }

    case CLEAR_CART:
      return initialState;

    case LOAD_CART:
      return {
        ...state,
        items: action.payload || [],
        totalItems: (action.payload || []).reduce(
          (sum, item) => sum + item.quantity,
          0
        ),
        totalAmount: (action.payload || []).reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
      };

    default:
      return state;
  }
}

// Cart Provider Component
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart);
        dispatch({ type: LOAD_CART, payload: cart });
      } catch (error) {
        console.error('خطأ في تحميل السلة:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (item) => {
    dispatch({ type: ADD_ITEM, payload: item });
  };

  const removeFromCart = (productId, warehouseId) => {
    dispatch({
      type: REMOVE_ITEM,
      payload: { productId, warehouseId },
    });
  };

  const updateQuantity = (productId, warehouseId, quantity) => {
    dispatch({
      type: UPDATE_QUANTITY,
      payload: { productId, warehouseId, quantity },
    });
  };

  const clearCart = () => {
    dispatch({ type: CLEAR_CART });
  };

  const getCartByWarehouse = (warehouseId) => {
    return state.items.filter((item) => item.warehouseId === warehouseId);
  };

  const value = {
    items: state.items,
    totalItems: state.totalItems,
    totalAmount: state.totalAmount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartByWarehouse,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}
