import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import {
  FloatingCompareBar,
  InquiryModal,
  ToastContainer,
} from './components/ShowroomOverlays';
import { ShowroomProvider } from './context/ShowroomContext';
import { AboutPage } from './pages/AboutPage';
import { ComparePage } from './pages/ComparePage';
import { ContactPage } from './pages/ContactPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { ExplorePage } from './pages/ExplorePage';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { InventoryAdminPage } from './pages/InventoryAdminPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage mode="catalog" />} />
          <Route path="/brands" element={<ExplorePage mode="brands" />} />
          <Route path="/categories" element={<ExplorePage mode="categories" />} />
          <Route path="/vehicle/:id" element={<VehicleDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/inventory-admin" element={<InventoryAdminPage />} />
          <Route path="/developer" element={<DeveloperPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <ShowroomProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#0B0C0E] text-[#F5F4F0]">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <FloatingCompareBar />
          <InquiryModal />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </ShowroomProvider>
  );
}
