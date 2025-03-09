
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Navigation links
  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'Features', href: '/#features' },
    { title: 'FAQ', href: '/#faq' },
    { title: 'Blog', href: '/blog' },
  ];

  // Check if current route matches the nav link
  const isActive = (path: string) => {
    if (path.startsWith('/#')) {
      return location.pathname === '/' && path.endsWith(location.hash);
    }
    // For blog posts, match the parent route
    if (location.pathname.startsWith('/blog/') && path === '/blog') {
      return true;
    }
    return location.pathname === path;
  };

  // Apply navbar background when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="section-container flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="logo-container">
          <img src="/thumbsavior-icon.png" alt="ThumbSavior Logo" className="logo" />
          <span className="text-xl font-display font-bold text-red-500">ThumbSavior</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              to={link.href} 
              className={`link text-sm font-medium ${isActive(link.href) ? 'text-red-500 after:scale-x-100' : ''}`}
            >
              {link.title}
            </Link>
          ))}
          <Link
            to="/#download"
            className="button-primary animate-scale-in"
          >
            Download Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="flex md:hidden focus:outline-none" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-red-500" />
          ) : (
            <Menu className="h-6 w-6 text-red-500" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full glass-dark overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="section-container py-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              to={link.href} 
              className={`text-sm font-medium px-4 py-2 rounded-md transition-colors ${
                isActive(link.href) 
                  ? 'bg-red-500 text-white' 
                  : 'hover:bg-red-100'
              }`}
              onClick={closeMenu}
            >
              {link.title}
            </Link>
          ))}
          <Link
            to="/#download"
            className="button-primary text-center mt-2"
            onClick={closeMenu}
          >
            Download Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
