import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import './i18n';

import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import Chatbot from './components/common/Chatbot';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import StudentDetailPage from './pages/StudentDetailPage';
import AdminDashboard from './pages/AdminDashboard';

function Layout({ children, showChatbot = false }) {
  return (
    <>
      <Navbar />
      <main className="page-enter">{children}</main>
      {showChatbot && <Chatbot />}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: { borderRadius: '12px', fontSize: '14px', fontFamily: 'Poppins, sans-serif' },
              success: { iconTheme: { primary: '#08CB00', secondary: '#fff' } },
            }}
          />
          <Routes>
            {/* Public */}
            <Route path="/" element={<Layout><LandingPage /></Layout>} />
            <Route path="/login" element={<LoginPage />} />

            {/* Teacher routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <Layout showChatbot>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/students/:id" element={
              <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                <Layout showChatbot>
                  <StudentDetailPage />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Admin routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout showChatbot>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
