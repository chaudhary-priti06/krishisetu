import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CloudRain,
  ThermometerSun,
  Droplets,
  Wind,
  AlertCircle,
  TrendingUp,
  MapPin,
  BarChart3
} from 'lucide-react';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const FarmerDashboard = () => {
  const [weather, setWeather] = useState(null);
  const [location] = useState('Delhi, India');

  const mockWeather = {
    current: {
      temp: 32,
      humidity: 65,
      wind: 12,
      rainProb: 30
    },

    forecast: [
      { day: 'Today', temp: 32, rain: 30 },
      { day: 'Mon', temp: 34, rain: 10 },
      { day: 'Tue', temp: 33, rain: 60 },
      { day: 'Wed', temp: 31, rain: 20 },
      { day: 'Thu', temp: 35, rain: 5 },
      { day: 'Fri', temp: 36, rain: 80 },
      { day: 'Sat', temp: 34, rain: 15 }
    ]
  };

  const analyticsData = [
    { month: 'Jan', yield: 1200 },
    { month: 'Feb', yield: 1350 },
    { month: 'Mar', yield: 1450 },
    { month: 'Apr', yield: 1600 },
    { month: 'May', yield: 1750 },
    { month: 'Jun', yield: 1900 }
  ];

  useEffect(() => {
    setWeather(mockWeather);
  }, []);

  const WeatherCard = ({ icon: Icon, title, value, unit, color }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl bg-gradient-to-r ${color} shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>

        <div className="text-3xl font-bold text-gray-900">
          {value}
          {unit}
        </div>
      </div>

      <h3 className="font-semibold text-gray-700 mb-1">{title}</h3>

      <p className="text-sm text-green-600 font-medium group-hover:text-green-700">
        Perfect for farming
      </p>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Welcome Back, Ram Singh
          </h1>

          <p className="text-gray-600 mt-2">
            Here's what's happening on your farm today
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/50">
          <MapPin className="w-5 h-5 text-green-600" />

          <span>{location}</span>

          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
      </motion.div>

      {/* Weather Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {weather &&
          [
            {
              Icon: ThermometerSun,
              title: 'Temperature',
              value: weather.current.temp,
              unit: '°C',
              color: 'from-orange-400 to-yellow-500'
            },

            {
              Icon: Droplets,
              title: 'Humidity',
              value: weather.current.humidity,
              unit: '%',
              color: 'from-blue-400 to-cyan-500'
            },

            {
              Icon: Wind,
              title: 'Wind Speed',
              value: weather.current.wind,
              unit: 'km/h',
              color: 'from-purple-400 to-indigo-500'
            },

            {
              Icon: CloudRain,
              title: 'Rain Probability',
              value: weather.current.rainProb,
              unit: '%',
              color: 'from-blue-500 to-indigo-600'
            }
          ].map((item, idx) => (
            <WeatherCard key={idx} {...item} />
          ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Forecast */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <BarChart3 className="w-8 h-8" />
            7-Day Forecast
          </h3>

          {weather && (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weather.forecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

                <XAxis dataKey="day" stroke="#64748b" />

                <YAxis stroke="#64748b" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#10b981"
                  strokeWidth={4}
                  dot={{ fill: '#10b981', strokeWidth: 2 }}
                />

                <Line
                  type="monotone"
                  dataKey="rain"
                  stroke="#3b82f6"
                  strokeWidth={4}
                  dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Analytics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-600" />
            Yield Analytics
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

              <XAxis dataKey="month" stroke="#64748b" />

              <YAxis stroke="#64748b" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="yield"
                stroke="#10b981"
                strokeWidth={5}
                dot={{ fill: '#10b981', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Quick Actions + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Quick Actions
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                icon: '🌱',
                label: 'Crop Advisory'
              },

              {
                icon: '🌤️',
                label: 'Weather Forecast'
              },

              {
                icon: '🚨',
                label: 'Rain Alerts'
              },

              {
                icon: '📊',
                label: 'Analytics'
              },

              {
                icon: '🗺️',
                label: 'Farm Map'
              },

              {
                icon: '💧',
                label: 'Irrigation'
              }
            ].map((action, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-sm border border-white/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="text-3xl mb-3">
                  {action.icon}
                </div>

                <div className="font-semibold text-gray-900 group-hover:text-gray-700">
                  {action.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-orange-50 to-red-50 backdrop-blur-xl rounded-3xl p-8 border border-orange-200 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-500 rounded-2xl">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              3 Active Alerts
            </h3>
          </div>

          <div className="space-y-4">
            {[
              '⚠️ High rain probability (80%) on Friday',
              '🌡️ Temperature above 35°C expected',
              '💧 Soil moisture low - consider irrigation'
            ].map((alert, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-white/80 rounded-2xl border-l-4 border-orange-500"
              >
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />

                <span className="text-sm text-gray-700 leading-relaxed">
                  {alert}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FarmerDashboard;