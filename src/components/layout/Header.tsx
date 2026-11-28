import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

// Outside link used in the header.
const DONATE_URL = 'https://pages.razorpay.com/pl_SJgBlR0rJkwotY/view';

type NavItem = { name: string; path: string; external?: boolean };

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'GlobalGirrlzSAT', path: '/globalgirrlzsat' },
    { name: 'Partners', path: '/partners' },
    { name: 'Patrons of Honor', path: '/patrons-of-honor' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About Us', path: '/about' },
    { name: 'Advisors', path: '/advisors' },
    { name: 'Countries', path: '/countries' },
    { name: 'Devis', path: '/devis' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const desktopClass = (item: NavItem) =>
    `text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
      !item.external && isActive(item.path)
        ? 'text-purple-400 border-b-2 border-purple-400 pb-1'
        : 'text-white/80 hover:text-purple-300'
    }`;

  const mobileClass = (item: NavItem) =>
    `block px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
      !item.external && isActive(item.path)
        ? 'text-purple-400 bg-purple-500/20'
        : 'text-white/80 hover:text-purple-300 hover:bg-purple-500/10'
    }`;

  const donateClass =
    'inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition-transform duration-200 hover:scale-105 whitespace-nowrap';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <Link to="/" className="flex items-center min-w-0 flex-1 lg:flex-none">
            <img
              src="https://raw.githubusercontent.com/financial1mastery1hub-sudo/Shakthisat/main/src/img/shakthisat1.png"
              className="block h-8 w-auto max-w-full sm:h-10"
              alt="Mission ShakthiSat - Global Space Initiative Empowering Girls"
              title="Mission ShakthiSat - Space Tech India"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.name}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={desktopClass(item)}
                >
                  {item.name}
                </a>
              ) : (
                <Link key={item.name} to={item.path} className={desktopClass(item)}>
                  {item.name}
                </Link>
              )
            )}
            <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className={donateClass}>
              Donate Now
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-1 shrink-0">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 shrink-0"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/90 rounded-lg mt-2">
              {navItems.map((item) =>
                item.external ? (
                  <a
                    key={item.name}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className={mobileClass(item)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={mobileClass(item)}
                  >
                    {item.name}
                  </Link>
                )
              )}
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className={`${donateClass} w-full mt-2`}
              >
                Donate Now
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
