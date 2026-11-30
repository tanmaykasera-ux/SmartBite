import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  UtensilsCrossed,
  ArrowUpRight,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-800 via-brand-900 to-brand-950 text-brand-100 border-t border-brand-800">
      {/* Subtle Decorative Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-saffron-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-brand-600/10 blur-3xl"
      />

      {/* Top Institutional Value Strip */}
      <div className="relative border-b border-brand-800/90 bg-brand-900/80 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-brand-800 border border-brand-700 flex items-center justify-center text-saffron-400 shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-display font-bold text-white">
                Entitlement-First Institutional SaaS • Not a Food Delivery App
              </p>
              <p className="text-xs sm:text-sm text-brand-100/85 mt-0.5">
                Students retain 100% of their meal entitlement regardless of whether they respond to a meal attendance poll.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-medium text-brand-100">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/80 border border-brand-700">
              <CheckCircle2 className="w-4 h-4 text-saffron-400" /> Free for Students
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/80 border border-brand-700">
              <CheckCircle2 className="w-4 h-4 text-saffron-400" /> Built for Mess Operators
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/80 border border-brand-700">
              <CheckCircle2 className="w-4 h-4 text-saffron-400" /> Weekly Menu &amp; Plate Polls
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid with Enhanced Spacing */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand & Contact Details */}
          <div className="lg:col-span-5 space-y-5 pr-0 lg:pr-8">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <div className="w-11 h-11 rounded-2xl bg-brand-800 border border-brand-700 group-hover:bg-brand-700 transition-colors flex items-center justify-center text-saffron-400 shadow-md">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <span className="text-2xl font-display font-extrabold tracking-tight text-white">
                  Bhojan <span className="text-saffron-400">IQ</span>
                </span>
                <p className="text-xs font-medium text-brand-200 flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3 h-3 text-saffron-400" />
                  Waste less. Serve better.
                </p>
              </div>
            </Link>

            <p className="text-sm text-brand-100/85 max-w-md leading-relaxed">
              Bhojan IQ is an institutional mess management platform designed for college messes, hostels, and campus dining halls to forecast meal attendance, plan weekly menus, and reduce plate waste.
            </p>

            <div className="space-y-3 pt-2 text-xs text-brand-100/90">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-brand-900/90 border border-brand-700 flex items-center justify-center text-saffron-400 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href="mailto:hello@yourdomain.example" className="hover:text-white transition-colors">
                  hello@yourdomain.example (Placeholder)
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-brand-900/90 border border-brand-700 flex items-center justify-center text-saffron-400 shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>
                  +91 00000 00000 (Placeholder Helpline • Mon–Sat, 9 AM – 7 PM IST)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-brand-900/90 border border-brand-700 flex items-center justify-center text-saffron-400 shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Campus Partner Desk, Your Institution Address (Placeholder)</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
                { label: 'Twitter / X', href: 'https://x.com', icon: Twitter },
                { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
                { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
              ].map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.label}
                    className="w-9 h-9 rounded-full bg-brand-900/80 hover:bg-brand-800 border border-brand-700/90 flex items-center justify-center text-saffron-300 hover:text-white transition-all hover:-translate-y-0.5"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-display font-bold uppercase tracking-wider text-saffron-300">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-brand-100/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Pricing (Indicative)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Access */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-display font-bold uppercase tracking-wider text-saffron-300">
              Portals &amp; Access
            </h3>
            <ul className="space-y-3 text-sm text-brand-100/80">
              <li>
                <Link to="/mess-owner-dashboard" className="hover:text-white transition-colors">
                  Mess Owner Dashboard
                </Link>
              </li>
              <li>
                <Link to="/student-dashboard" className="hover:text-white transition-colors">
                  Student Free Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Account Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Sign Up (Mess / Student)
                </Link>
              </li>
              <li>
                <Link
                  to="/request-demo"
                  className="inline-flex items-center gap-1 font-semibold text-saffron-300 hover:text-white transition-colors"
                >
                  Get a Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-display font-bold uppercase tracking-wider text-saffron-300">
              Core Solutions
            </h3>
            <ul className="space-y-3 text-sm text-brand-100/80">
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Plate-Based Demand Forecasting
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Food Waste Tracking (Plates)
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Weekly Menu Planner
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Per-Meal Attendance Polls
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Attendance Reports &amp; Feedback
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-8 border-t border-brand-800/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-300">
          <p>© {new Date().getFullYear()} Bhojan IQ. Waste less. Serve better.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms of Institutional Service
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Student Entitlement Charter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
