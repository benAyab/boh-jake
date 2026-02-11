import React from 'react';
import { Link, BrowserRouter, Routes, Route } from 'react-router-dom';

import { createPageUrl } from './utils';
import { Home, Settings, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

import Dashboard from './pages/Dashboard';
import SettingPage from './pages/Settings';

export default function Layout({ children, currentPageName }) {
  const navItems = [
    { name: 'Dashboard', icon: Home, path: 'Dashboard', component: <Dashboard/> },
    { name: 'Paramètres', icon: Settings, path: 'Settings', component: <SettingPage/> }
  ];

  

  return (
    <BrowserRouter>
      <div className="min-h-screen">
      {/* Top Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-2xl border-b border-white/20"
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Air Quality Monitor</h1>
              <p className="text-xs text-gray-600">Surveillance en temps réel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={createPageUrl(item.path)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/60 text-gray-900 shadow-lg'
                      : 'text-gray-600 hover:bg-white/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      </motion.nav>

      {/* Main Content */}
      <main className="pt-16">
        {children}
      </main>

      <Routes>
        {navItems.map((item) => {
          return (
            <Route
              path={ createPageUrl(item.path) }
              element={ item.component }
            />
          );
        })}
      </Routes>

      {/* Footer */}
      <footer className="relative z-10 mt-20 py-8 bg-white/20 backdrop-blur-xl border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-600">
              © { (new Date()).getFullYear() } Air Quality Monitor. Surveillance en temps réel de la qualité de l'air.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Données mises à jour toutes les 10 secondes
            </p>
          </div>
        </div>
      </footer>
      </div>
    </BrowserRouter>
  );
}