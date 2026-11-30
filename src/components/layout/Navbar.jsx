import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  UtensilsCrossed,
  Menu,
  X,
  ArrowRight,
  LogIn,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import Button from '../common/Button';
import { useAuth, getDashboardPathForRole } from '../../context/AuthContext';

const navLinks = [
  { name: 'Home', path: '/', hash: '' },
  { name: 'Features', path: '/#features', routeFallback: '/features' },
  { name: 'How It Works', path: '/#how-it-works', routeFallback: '/#how-it-works' },
  { name: 'Pricing', path: '/#pricing', routeFallback: '/pricing' },
  { name: 'About Us', path: '/about', hash: '' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (e, item) => {
    setMobileMenuOpen(false);
    if (item.path.startsWith('/#')) {
      const targetId = item.path.replace('/#', '');
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const dashboardUrl = user ? getDashboardPathForRole(user.role) : '/mess-owner-dashboard';

  return (
    <header className="sticky top-0 z-50 w-full bg-cream-50/95 backdrop-blur-md border-b border-amber-200/70">
      {/* Top Status & Business Model Strip */}
      <div className="bg-brand-800 text-brand-50 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-saffron-400 shrink-0" />
            <span className="truncate sm:whitespace-normal">
              <strong className="font-semibold text-saffron-300">Waste less. Serve better.</strong>{' '}
              <span className="hidden sm:inline">
                Bhojan IQ Institutional Mess Platform — Free for Students • Unconditional Meal Entitlement Guaranteed
              </span>
              <span className="sm:hidden">Free for Students • 100% Entitled</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {!isSupabaseConfigured ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-saffron-500/20 text-saffron-200 border border-saffron-400/30 text-[11px] font-semibold">
                <AlertCircle className="w-3 h-3 text-saffron-300" />
                Demo Mode (Supabase .env Not Connected)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-900 text-brand-100 border border-brand-700 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron-400 animate-pulse" />
                Supabase Live Connected
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          {/* 1. Bhojan IQ Logo Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-brand-800 flex items-center justify-center text-saffron-400 shadow-sm group-hover:bg-brand-900 transition-colors border border-brand-700">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-brand-800">
                  Bhojan <span className="text-saffron-500">IQ</span>
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#6B7280] -mt-0.5">
                Waste less. Serve better.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links: Home, Features, How It Works, Pricing, About Us */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/' && !location.hash
                  : location.pathname === link.path ||
                    location.pathname === link.routeFallback;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cream-100 text-brand-800 font-semibold border border-saffron-300/60'
                      : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-cream-100/70'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Hierarchy: Login is Primary Dark-Green CTA, Get a Demo is Secondary Outlined */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  to="/request-demo"
                  className="border-brand-800/60 text-brand-800 hover:bg-cream-100"
                >
                  Get a Demo
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  to={dashboardUrl}
                  icon={LayoutDashboard}
                  iconPosition="left"
                >
                  {user.role === 'mess_owner'
                    ? 'Mess Owner Dashboard'
                    : user.role === 'super_admin'
                    ? 'Admin Console'
                    : 'Student Portal'}
                </Button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2.5 rounded-full text-[#6B7280] hover:text-[#1F2937] hover:bg-cream-100 transition-colors"
                  title="Log Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  to="/request-demo"
                  className="border-brand-800/60 text-brand-800 hover:bg-cream-100"
                >
                  Get a Demo
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  to="/login"
                  icon={ArrowRight}
                >
                  Login
                </Button>
              </>
            )}
          </div>

          {/* Mobile Actions: Immediate Login Access + Hamburger Menu Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {user ? (
              <Button
                variant="primary"
                size="sm"
                to={dashboardUrl}
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                to="/login"
                icon={LogIn}
                iconPosition="left"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full text-[#1F2937] hover:bg-cream-100 focus:outline-none focus:ring-2 focus:ring-saffron-500"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown: Login is Primary Full-Width Dark-Green CTA; Get a Demo is Secondary Outlined Underneath */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-amber-200 px-4 pt-3 pb-6 space-y-4 shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(e, link)}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-[#1F2937] hover:bg-cream-100 hover:text-brand-800 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            {user ? (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  to={dashboardUrl}
                  icon={LayoutDashboard}
                  iconPosition="left"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full"
                >
                  Open Dashboard ({user.fullName})
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  to="/request-demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full border-brand-800/60 text-brand-800 hover:bg-cream-100"
                >
                  Get a Demo
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={handleLogout}
                  className="w-full"
                >
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  to="/login"
                  icon={ArrowRight}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full"
                >
                  Login
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  to="/request-demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full border-brand-800/60 text-brand-800 hover:bg-cream-100"
                >
                  Get a Demo
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
