import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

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

interface NavigationProps {
  currentPage: Page;
  navigate: (page: Page) => void;
}

const Navigation = ({ currentPage, navigate }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Services', page: 'services/tourist-visa-extension' },
    { label: 'Pricing', page: 'home' },
    { label: 'FAQ', page: 'home' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    navigate(page);
    setIsMobileMenuOpen(false);
  };

  const isActive = (page: Page) => currentPage === page;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="text-xl lg:text-2xl font-bold text-[#111111]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              StaySure
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.page)}
                  className={`text-sm font-medium transition-colors ${
                    isActive(link.page)
                      ? 'text-[#111111]'
                      : 'text-[#6D6D6D] hover:text-[#111111]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('apply')}
                className="btn-primary text-sm"
              >
                Check eligibility
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-[rgba(17,17,17,0.04)] transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#111111]" />
              ) : (
                <Menu className="w-6 h-6 text-[#111111]" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.page)}
              className={`text-2xl font-medium transition-colors ${
                isActive(link.page)
                  ? 'text-[#111111]'
                  : 'text-[#6D6D6D] hover:text-[#111111]'
              }`}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('apply')}
            className="btn-primary text-lg mt-4"
          >
            Start your extension
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
