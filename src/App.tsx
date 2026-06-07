import React, { Suspense, lazy } from 'react';
import ScrollToTop from './components/ScrollToTop';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import ProtectedRoute from './components/ProtectedRoute';

const Events = lazy(() => import('./components/Events'));
const Team = lazy(() => import('./components/Team'));
const Resources = lazy(() => import('./components/Resources'));
const Contact = lazy(() => import('./components/Contact'));
const LegacyPage = lazy(() => import('./components/LegacyPage'));
const BlogViewer = lazy(() => import('./components/BlogViewer.tsx'));
const CertificatePortal = lazy(() => import('./components/CertificatePortal.tsx'));
const Callback = lazy(() => import('./components/Callback.tsx'));
const Login = lazy(() => import('./components/Admin/Login.tsx'));
const AdminDashboard = lazy(() => import('./components/Admin/AdminDashboard.tsx'));
import { ProtectedRoute as AdminProtectedRoute } from './components/Admin/AdminDashboard.tsx';
import { AuthProvider } from './components/Admin/AuthContext.tsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-neutral-950 text-white">
          <Header />
          <main>
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center text-neutral-300">
                  Loading...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/blog/:slug" element={<BlogViewer />} />
                <Route path="/events" element={<Events />} />
                <Route path="/team" element={<Team />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/legacy" element={<LegacyPage />} />
                <Route path="/certificates" element={<CertificatePortal />} />
                <Route path="/callback" element={<Callback />} />
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin/*" element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                } />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;