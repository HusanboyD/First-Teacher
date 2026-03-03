import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './component/Navbarr';
import Foter from './component/Footer';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // `#ustoz` → `#ustoz`
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div>
      <ToastContainer position="top-center" />
      <Navbar />
      <main className="kor5">
        <Outlet />
      </main>
      <Foter />
    </div>
  );
}

export default App;
