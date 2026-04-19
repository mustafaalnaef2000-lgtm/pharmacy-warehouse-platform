/*!
 * منصة ربط الصيدليات بمستودعات الأدوية
 * Pharmacy-Warehouse Platform
 *
 * © 2026 المهندس مصطفى النايف — جميع الحقوق محفوظة.
 * © 2026 Eng. Mustafa Al-Nayef. All rights reserved.
 */

import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './models/context/AppProvider';
import AppRoutes from './controllers/routes/AppRoutes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/rtl.css';

function App() {
  // Signature in DevTools console — non-intrusive attribution
  useEffect(() => {
    const title = 'منصة ربط الصيدليات بمستودعات الأدوية';
    const credit = 'المهندس مصطفى النايف  |  Eng. Mustafa Al-Nayef';
    const year = new Date().getFullYear();
    // eslint-disable-next-line no-console
    console.log(
      `%c${title}%c\n© ${year} — ${credit}\nجميع الحقوق محفوظة.`,
      'color:#0B5F82;font-weight:800;font-size:14px;',
      'color:#10B981;font-weight:600;font-size:12px;'
    );
  }, []);

  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
        <ToastContainer
          position="top-left"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={true}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
