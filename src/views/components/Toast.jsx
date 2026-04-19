import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const showToast = {
  success: (message, options = {}) =>
    toast.success(message, {
      position: document.documentElement.dir === 'rtl' ? 'top-left' : 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options,
    }),
  error: (message, options = {}) =>
    toast.error(message, {
      position: document.documentElement.dir === 'rtl' ? 'top-left' : 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options,
    }),
  warning: (message, options = {}) =>
    toast.warning(message, {
      position: document.documentElement.dir === 'rtl' ? 'top-left' : 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options,
    }),
  info: (message, options = {}) =>
    toast.info(message, {
      position: document.documentElement.dir === 'rtl' ? 'top-left' : 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options,
    }),
};

const Toast = () => {
  return (
    <ToastContainer
      position={document.documentElement.dir === 'rtl' ? 'top-left' : 'top-right'}
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      rtl={document.documentElement.dir === 'rtl'}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
  );
};

export default Toast;
