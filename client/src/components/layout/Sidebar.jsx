import React from 'react';
import { motion } from 'framer-motion';

import {
  Home,
  CloudRain,
  Leaf,
  Bell,
  Settings,
  BarChart3,
  Shield
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

const navItems = [
  {
    icon: Home,
    label: 'Dashboard',
    path: '/dashboard'
  },

  {
    icon: CloudRain,
    label: 'Weather',
    path: '/weather'
  },

  {
    icon: Leaf,
    label: 'Crop Advisory',
    path: '/advisory'
  },

  {
    icon: Bell,
    label: 'Alerts',
    path: '/alerts'
  },

  {
    icon: BarChart3,
    label: 'Analytics',
    path: '/analytics'
  },

  {
    icon: Settings,
    label: 'Settings',
    path: '/settings'
  }
];

const Sidebar = () => {
  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="relative w-64 min-h-screen bg-white/80 backdrop-blur-xl border-r border-white/50 shadow-2xl"
    >
      {/* Logo Section */}
      <div className="p-8 border-b border-white/50">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
            <Leaf className="w-8 h-8 text-white" />
          </div>

          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              KrishiSetu
            </h2>

            <p className="text-sm text-gray-500">
              Smart Farming
            </p>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-2xl">
          <div className="w-10 h-10 rounded-2xl bg-green-200 flex items-center justify-center font-bold text-green-700">
            R
          </div>

          <div>
            <div className="font-semibold text-gray-900 text-sm">
              Ram Singh
            </div>

            <div className="text-xs text-green-600">
              Farmer Pro
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/25'
                    : 'text-gray-700 hover:bg-green-50 hover:text-green-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-6 h-6 ${
                      isActive
                        ? 'text-white'
                        : 'group-hover:text-green-600'
                    }`}
                  />

                  <span className="font-medium">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Premium Card */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>

              <div>
                <div className="font-semibold text-gray-900 text-sm">
                  Premium Plan
                </div>

                <div className="text-xs text-gray-500">
                  Unlimited forecasts
                </div>
              </div>
            </div>

            <div className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
              Active
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;