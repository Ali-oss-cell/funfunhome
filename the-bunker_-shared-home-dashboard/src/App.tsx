import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ProtectedBunkerApp from './pages/ProtectedBunkerApp';
import { isLoggedIn } from './lib/auth';

function LoginRedirect() {
  if (isLoggedIn()) {
    return <Navigate to="/app" replace />;
  }
  return <LoginPage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginRedirect />} />
        <Route path="/app" element={<ProtectedBunkerApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
