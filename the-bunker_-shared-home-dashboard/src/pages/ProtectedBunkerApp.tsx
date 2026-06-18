import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../lib/auth';
import BunkerApp from '../pages/BunkerApp';

export default function ProtectedBunkerApp() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  return <BunkerApp />;
}
