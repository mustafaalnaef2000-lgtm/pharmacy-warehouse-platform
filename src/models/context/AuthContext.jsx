import { createContext, useReducer, useEffect } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext();

// Action Types
const LOGIN_START = 'LOGIN_START';
const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
const LOGIN_FAILURE = 'LOGIN_FAILURE';
const LOGOUT = 'LOGOUT';
const UPDATE_PROFILE = 'UPDATE_PROFILE';
const SET_LOADING = 'SET_LOADING';
const RESTORE_SESSION = 'RESTORE_SESSION';

// Initial State
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

// Reducer Function
function authReducer(state, action) {
  switch (action.type) {
    case LOGIN_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        isAuthenticated: false,
      };
    case LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      };
    case UPDATE_PROFILE:
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload,
        },
      };
    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case RESTORE_SESSION:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: !!action.payload.token,
        isLoading: false,
      };
    default:
      return state;
  }
}

// Auth Provider Component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');

    if (token && user) {
      try {
        const parsedUser = JSON.parse(user);
        dispatch({
          type: RESTORE_SESSION,
          payload: { token, user: parsedUser },
        });
      } catch (error) {
        console.error('خطأ في استعادة الجلسة:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        dispatch({ type: SET_LOADING, payload: false });
      }
    } else {
      dispatch({ type: SET_LOADING, payload: false });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: LOGIN_START });
    try {
      const data = await authService.login(email, password);
      dispatch({
        type: LOGIN_SUCCESS,
        payload: {
          user: data.user,
          token: data.token,
        },
      });
      return data;
    } catch (error) {
      const errorMessage = error.message || 'فشل تسجيل الدخول';
      dispatch({ type: LOGIN_FAILURE, payload: errorMessage });
      throw error;
    }
  };

  const register = async (data) => {
    dispatch({ type: LOGIN_START });
    try {
      const response = await authService.register(data);
      dispatch({
        type: LOGIN_SUCCESS,
        payload: {
          user: response.user,
          token: response.token,
        },
      });
      return response;
    } catch (error) {
      const errorMessage = error.message || 'فشل التسجيل';
      dispatch({ type: LOGIN_FAILURE, payload: errorMessage });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    } finally {
      dispatch({ type: LOGOUT });
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(profileData);
      dispatch({
        type: UPDATE_PROFILE,
        payload: response.user,
      });
      return response;
    } catch (error) {
      throw error;
    }
  };

  const changePassword = async (passwordData) => {
    try {
      const response = await authService.changePassword(passwordData);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const forgotPassword = async (email) => {
    try {
      const response = await authService.forgotPassword(email);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (token, password) => {
    try {
      const response = await authService.resetPassword(token, password);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const value = {
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
