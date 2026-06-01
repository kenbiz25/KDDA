import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Layout from './components/layout/Layout';

// Page imports
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Activities from './pages/Activities';
import AboutDiabetes from './pages/AboutDiabetes';
import Projects from './pages/Projects';
import Tender from './pages/Tender';
import Opportunities from './pages/Opportunities';
import Contact from './pages/Contact';
import ActivityDetail from './pages/ActivityDetail';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#f3f0ff]">
        <div className="w-20 h-20 border-[6px] border-[#2514BC]/20 border-t-[#2514BC] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Home" replace />} />
      <Route element={<Layout />}>
        <Route path="/Home" element={<Home />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Activities" element={<Activities />} />
        <Route path="/Activities/:slug" element={<ActivityDetail />} />
        <Route path="/AboutDiabetes" element={<AboutDiabetes />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Tender" element={<Tender />} />
        <Route path="/Opportunities" element={<Opportunities />} />
        <Route path="/Contact" element={<Contact />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;