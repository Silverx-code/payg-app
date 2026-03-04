import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

const SignupPage = ({ onNavigate, onLogin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onLogin({
          token: data.token,
          username: data.user.username || username,
          userId: data.user.id || data.userId
        });
      } else {
        setError(data.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">

        {/* Left Side - Signup Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
          {/* Mobile Logo */}
          <div className="md:hidden flex flex-col items-center mb-8">
            <img src="2.jpeg" alt="PAYG Logo" className="h-24 w-24 object-contain mb-4" />
            <span className="text-3xl font-bold text-emerald-700">PAYG</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
            <p className="text-gray-600">Join PAYG and simplify your insurance</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-gray-900"
                placeholder="johndoe"
                required
              />
            </div>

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
                minLength={6}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-gray-900"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <span className="text-gray-600">Already have an account? </span>
            <button
              onClick={() => onNavigate('login')}
              className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
            >
              Sign in
            </button>
          </div>

          <button
            onClick={() => onNavigate('welcome')}
            className="mt-6 w-full py-3 text-gray-600 hover:text-gray-900 transition-colors font-medium border border-gray-200 rounded-xl hover:bg-gray-50"
          >
            ← Back to Home
          </button>
        </div>

        {/* Right Side - Logo and Branding */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-amber-600 to-amber-700 rounded-3xl p-12 shadow-2xl min-h-[600px]">
          <div className="mb-8">
            <img src="2.jpeg" alt="PAYG Logo" className="h-48 w-48 object-contain drop-shadow-2xl" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Join PAYG Today</h2>
          <p className="text-amber-100 text-center text-lg leading-relaxed max-w-md">
            Get started in minutes and experience seamless insurance management with top-tier security and instant processing.
          </p>
          <div className="mt-8 space-y-4 w-full max-w-sm">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">✓</div>
              <div>
                <div className="text-white font-semibold">Secure & Safe</div>
                <div className="text-amber-100 text-sm">Bank-level encryption</div>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">⚡</div>
              <div>
                <div className="text-white font-semibold">Fast Setup</div>
                <div className="text-amber-100 text-sm">Get started instantly</div>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">🏥</div>
              <div>
                <div className="text-white font-semibold">Multiple Providers</div>
                <div className="text-amber-100 text-sm">Access 50+ partners</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
