import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

const LoginPage = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onLogin({
          token: data.token,
          username: data.user.username || data.username,
          userId: data.user.id || data.userId
        });
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">

        {/* Left Side - Logo and Branding */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-12 shadow-2xl min-h-[600px]">
          <div className="mb-8">
            <img src="2.jpeg" alt="PAYG Logo" className="h-48 w-48 object-contain drop-shadow-2xl" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Welcome to PAYG</h2>
          <p className="text-emerald-100 text-center text-lg leading-relaxed max-w-md">
            Simplifying health insurance access through secure, reliable, and affordable mobile-based payment solutions.
          </p>
          <div className="mt-8 flex gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-emerald-100 text-sm">Users</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-emerald-100 text-sm">Partners</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-emerald-100 text-sm">Uptime</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
          {/* Mobile Logo */}
          <div className="md:hidden flex flex-col items-center mb-8">
            <img src="2.jpeg" alt="PAYG Logo" className="h-24 w-24 object-contain mb-4" />
            <span className="text-3xl font-bold text-emerald-700">PAYG</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to access your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-gray-900"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-gray-900"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-emerald-600 rounded" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <span className="text-gray-600">Don't have an account? </span>
            <button
              onClick={() => onNavigate('signup')}
              className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
            >
              Sign up
            </button>
          </div>

          <button
            onClick={() => onNavigate('welcome')}
            className="mt-6 w-full py-3 text-gray-600 hover:text-gray-900 transition-colors font-medium border border-gray-200 rounded-xl hover:bg-gray-50"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
