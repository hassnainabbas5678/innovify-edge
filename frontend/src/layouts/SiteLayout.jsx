import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Portfolio from "../pages/Portfolio";
import Process from "../pages/Process";
import Contact from "../pages/Contact";

import AdminLayout from "./AdminLayout";
import AdminLogin from "../admin/AdminLogin";
import Dashboard from "../admin/Dashboard";
import Projects from "../admin/Projects";
import NewProject from "../admin/NewProject";
import EditProject from "../admin/EditProject";
import Inbox from "../admin/Inbox";

import { isAuthed } from "../utils/auth";

function Protected({ children }) {
  return isAuthed() ? children : <Navigate to="/admin/login" replace />;
}

export default function SiteLayout() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-base text-white">
      {!isAdminRoute && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public */}
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
          <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
          <Route path="/process" element={<PageTransition><Process /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />

          {/* Admin */}
          <Route path="/admin/login" element={<PageTransition><AdminLogin /></PageTransition>} />

          <Route
            path="/admin"
            element={
              <Protected>
                <AdminLayout />
              </Protected>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/new" element={<NewProject />} />
            <Route path="projects/:id/edit" element={<EditProject />} />
            <Route path="inbox" element={<Inbox />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      {!isAdminRoute && <Footer />}
    </div>
  );
}
