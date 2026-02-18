import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    toast({
      title: `${newMode ? 'Dark' : 'Light'} mode activated`,
      duration: 1500,
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Artists', path: '/artists' },
  { name: 'Exhibitions', path: '/exhibitions' },
  { name: 'Contact', path: '/contact' },
];


  // Static cart item count for badge (replace with real state later)
  const cartItemCount = 3;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glassmorphic shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gallery-gradient">
              GalleryVerse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-foreground hover:text-gallery-purple transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {/* Cart Link */}
            <Link
              to="/cart"
              className="relative flex items-center text-foreground hover:text-gallery-purple transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="ml-1">Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center text-white font-bold">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label="Toggle dark mode">
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Link to="/login">
              <Button variant="ghost" className="hidden md:inline-flex">
                Sign In
              </Button>
            </Link>

            <Link to="/signup">
              <Button variant="default" className="hidden md:inline-flex bg-gallery-purple hover:bg-gallery-purple-dark">
                Join Us
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-4 pb-3 animate-fade-in">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-foreground hover:text-gallery-purple px-3 py-2 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* Cart Link mobile */}
              <Link
                to="/cart"
                className="relative flex items-center text-foreground hover:text-gallery-purple px-3 py-2 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Cart"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="ml-2">Cart</span>
                {cartItemCount > 0 && (
                  <span className="absolute top-1 right-6 bg-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center text-white font-bold">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              <div className="pt-2 flex flex-col space-y-2">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Sign In</Button>
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="default" className="bg-gallery-purple hover:bg-gallery-purple-dark w-full">
                    Join Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
