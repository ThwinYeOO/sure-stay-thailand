import { useState } from 'react';
import { Toaster } from 'sonner';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import ApplyPage from './pages/ApplyPage';
import TrackPage from './pages/TrackPage';
import KnowledgeCenter from './pages/KnowledgeCenter';
import ToolsPage from './pages/ToolsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPage from './pages/RefundPage';
import DisclaimerPage from './pages/DisclaimerPage';
import AdminDashboard from './pages/AdminDashboard';
import Chatbot from './components/Chatbot';
import Navigation from './components/Navigation';

type Page = 
  | 'home' 
  | 'services/tourist-visa-extension' 
  | 'apply' 
  | 'track' 
  | 'knowledge' 
  | 'tools' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'refund' 
  | 'disclaimer' 
  | 'admin';

// Create a navigation context
export const useNavigation = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  
  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  const Link = ({ to, children, className }: { to: Page; children: React.ReactNode; className?: string }) => (
    <a 
      href={`#${to}`} 
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
      className={className}
    >
      {children}
    </a>
  );
  
  return { currentPage, navigate, Link };
};

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  
  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigate={navigate} />;
      case 'services/tourist-visa-extension':
        return <ServicePage navigate={navigate} />;
      case 'apply':
        return <ApplyPage navigate={navigate} />;
      case 'track':
        return <TrackPage />;
      case 'knowledge':
        return <KnowledgeCenter navigate={navigate} />;
      case 'tools':
        return <ToolsPage navigate={navigate} />;
      case 'about':
        return <AboutPage navigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'refund':
        return <RefundPage />;
      case 'disclaimer':
        return <DisclaimerPage />;
      case 'admin':
        return <AdminDashboard navigate={navigate} />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F6]">
      <div className="grain-overlay" />
      <Navigation currentPage={currentPage} navigate={navigate} />
      {renderPage()}
      <Chatbot currentPage={currentPage} />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
